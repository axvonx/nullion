"""LLM calls for the content pipeline (scripts/bank/pipeline.py). Stdlib only.

Backends, all headless:
  gemini  `agy -p <prompt> --model gemini-4-hydrogen-low --output-format json`, run from a fresh EMPTY directory with
          no permissions (agy_text, 2026-12-08: from the repo it read AGENTS.md, +3k tokens a call, and held repo
          tools). Like the lean Claude path, files the prompt names are pasted in and the reply carries the JSON of
          each file to write. The "agy" role is Gemini whatever NULLION_A_BACKEND says (a second model family).
  haiku   `claude -p --model haiku --tools ""`, prompt on stdin, JSON on stdout. No tools means no permission
          prompts; we write any files ourselves.
  sonnet  the same lean `claude -p`, on Sonnet: for judgement calls Haiku was unsure of (inbox-triage.py).

Every output is validated by a caller-supplied function (raises ValueError with a message that says what is
wrong). On a failure the call is retried ONCE with that message appended to the prompt, then LLMError is raised.
Nothing about the user or their machine is added to a prompt: callers pass category data and repo-relative paths.

The "gemini" role (filter pass A, plan, escalate, links) runs on Claude Haiku by default (NULLION_A_BACKEND=claude,
the same defaults build.py uses); NULLION_A_BACKEND=agy puts it back on Gemini. On either it
runs LEAN (no tools): every repo file the prompt names is pasted into the prompt, and the model replies with the JSON
of each file it was told to write ({"files": {"<path>": <json>}}), which we write.

Every Claude call is LEAN (2026-11-28): `--setting-sources ""` (no CLAUDE.md, settings, hooks or memory) and a short
`--system-prompt` replacing Claude Code's. Measured on a one-word reply: 41,500 tokens per call with the defaults in
this repo (CLAUDE.md alone is ~14k), 984 lean; a pass-A file read with tools 85,273 vs 12,777. Overhead, not our
prompts (~2k tokens a call), was eating the plan's usage limit. Both passes on one model family are no longer independent (their errors correlate): a run says so in
its log, and precision samples from such a run are optimistic.

Environment overrides: NULLION_GEMINI_MODEL, NULLION_HAIKU_MODEL, NULLION_A_BACKEND (agy | claude), NULLION_A_MODEL,
NULLION_LLM_TIMEOUT (seconds per call).
"""
import json
import os
import pathlib
import re
import signal
import subprocess
import tempfile
import time
from typing import Any, Callable

REPO = pathlib.Path(__file__).resolve().parent.parent.parent
GEMINI_MODEL = os.environ.get("NULLION_GEMINI_MODEL", "gemini-4-hydrogen-low")
HAIKU_MODEL = os.environ.get("NULLION_HAIKU_MODEL", "claude-haiku-5-5")
SONNET_MODEL = os.environ.get("NULLION_SONNET_MODEL", "claude-sonnet-5-5")  # judgement calls Haiku was unsure of (inbox-triage.py); writes the recall probe
OPUS_MODEL = os.environ.get("NULLION_OPUS_MODEL", "claude-opus-5-5")  # calibrated as a probe writer (2026-12-02); keep for open-ended calls
A_BACKEND = os.environ.get("NULLION_A_BACKEND", "claude")  # agy (Gemini) is out of credits since 2026-11-28
A_MODEL = os.environ.get("NULLION_A_MODEL", "claude-haiku-5-5")
if A_BACKEND not in ("agy", "claude"):
    raise SystemExit(f"NULLION_A_BACKEND must be agy or claude, got {A_BACKEND!r}")
TIMEOUT = int(os.environ.get("NULLION_LLM_TIMEOUT", "1800"))
# Claude's --effort for every lean call (low | medium | high | max); unset = the CLI's default. Most output tokens are
# hidden reasoning (2026-11-29: ~75% of a typeface run's). Filter A/B (4 approved categories x 2 runs): low cut output
# tokens 18% and time 20% but tier agreement fell 88% -> 82% and off-bank keeps doubled, so it stays unset there.
EFFORT = os.environ.get("NULLION_EFFORT") or None
if EFFORT not in (None, "low", "medium", "high", "max"):
    raise SystemExit(f"NULLION_EFFORT must be low, medium, high or max, got {EFFORT!r}")


LEAN_SYSTEM = ("You are a careful, terse expert judge of computing terminology for a trivia game's answer bank. "
               "Follow the user's instructions and output format exactly. Reply with only what is asked: no prose, "
               "no code fences.")
LEAN = ["--no-session-persistence", "--disable-slash-commands", "--setting-sources", "", "--system-prompt", LEAN_SYSTEM]
PATH_RX = re.compile(r"(?<![\w/])((?:scripts|bank|design)/[A-Za-z0-9_.\-/]+\.(?:json|md|txt))")


def model_id(role: str) -> str:
    """The exact model a role runs on right now (env overrides applied): recorded with outputs whose meaning depends
    on the model, such as the recall probe (headrecall.py calibrates its bar per writer)."""
    ids = {"haiku": HAIKU_MODEL, "sonnet": SONNET_MODEL, "opus": OPUS_MODEL,
           "gemini": A_MODEL if A_BACKEND == "claude" else GEMINI_MODEL}
    if role not in ids:
        raise LLMError(f"unknown model role {role!r}")
    return ids[role]


def claude_text(model: str, prompt: str) -> subprocess.CompletedProcess:
    """One lean `claude -p` call, prompt on stdin. Returns the reply text as stdout, and the call's token usage
    (input incl. cache, output) as a `usage:` line in stderr for the call log."""
    r = run_group(["claude", "-p", "--model", model, "--tools", "", "--output-format", "json", *LEAN,
                   *(["--effort", EFFORT] if EFFORT else [])], stdin=prompt)
    try:
        d = json.loads(r.stdout)
    except json.JSONDecodeError:
        return r  # not the JSON envelope (an error text): the caller reports it as is
    u = d.get("usage") or {}
    tin = sum(int(u.get(k) or 0) for k in ("input_tokens", "cache_creation_input_tokens", "cache_read_input_tokens"))
    note = f"usage: {tin} in, {int(u.get('output_tokens') or 0)} out"
    rc = r.returncode if not d.get("is_error") else (r.returncode or 1)
    if d.get("is_error"):
        # The envelope carries the CLI's reason (an API error, a rate limit, a spent allowance). Without it a failure read
        # only "usage: 0 in, 0 out", and build.py could not tell a quota stop from anything else (2026-12-05: 26 drafts
        # failed in seconds that way).
        why = {k: d[k] for k in ("subtype", "api_error_status", "terminal_reason", "errors", "result") if d.get(k)}
        note = f"CLI error {json.dumps(why, ensure_ascii=False)[:600]}; {note}"
    return subprocess.CompletedProcess(r.args, rc, str(d.get("result") or ""), (r.stderr + "\n" + note).strip())


def agy_text(model: str, prompt: str) -> subprocess.CompletedProcess:
    """One lean agy (Gemini) call: run from a fresh empty directory with no permissions granted, so it reads no
    AGENTS.md (a symlink to CLAUDE.md: +3,011 input tokens a call, measured 2026-12-08) and cannot touch the repo. The
    caller pastes any files into the prompt (inline_files). agy's own agent prompt (~11.9k tokens) can't be dropped.
    Returns the reply as stdout and a `usage:` line in stderr, like claude_text."""
    with tempfile.TemporaryDirectory(prefix="nullion-agy-") as d:
        r = run_group(["agy", "-p", prompt, "--model", model, "--output-format", "json", "--disable-slash-commands"],
                      cwd=pathlib.Path(d))
    try:
        env = json.loads(r.stdout)
    except json.JSONDecodeError:
        return r  # not the JSON envelope (an error text): the caller reports it as is
    u = env.get("usage") or {}
    note = f"usage: {int(u.get('input_tokens') or 0)} in, {int(u.get('output_tokens') or 0) + int(u.get('thinking_tokens') or 0)} out"
    ok = env.get("status") == "SUCCESS"
    if not ok:
        note = f"agy status {env.get('status')!r}: {str(env)[:400]}; {note}"
    return subprocess.CompletedProcess(r.args, r.returncode if ok else (r.returncode or 1), str(env.get("response") or ""),
                                       (r.stderr + "\n" + note).strip())


def inline_files(prompt: str, outs: list[pathlib.Path]) -> str:
    """The prompt plus, for a model without file tools, every existing repo file it names (inputs) and the instruction
    to return the files it would have written (outs) as JSON."""
    out_rel = [str(o.relative_to(REPO)) for o in outs]
    seen, parts = set(), []
    for m in PATH_RX.finditer(prompt):
        rel = m.group(1).rstrip(".")
        f = REPO / rel
        if rel in seen or rel in out_rel or not f.is_file():
            continue
        seen.add(rel)
        parts.append(f"===== FILE {rel} =====\n{f.read_text(errors='replace')}")
    return (f"{prompt}\n\nOUTPUT OVERRIDE (supersedes any instruction above to read, write or validate files): you have no "
            f"file tools. The files the instructions name are pasted below. Do not describe writing files: reply with ONLY "
            f"one JSON object, no prose, no code fence: {{\"files\": {{{', '.join(json.dumps(r) + ': <the JSON that file would contain>' for r in out_rel)}}}}}\n\n"
            + "\n\n".join(parts))


class LLMError(RuntimeError):
    """An LLM call failed or kept returning output that does not validate."""


# The CLI's words for a spent usage allowance (build.py waits for the reset on these).
QUOTA_MARKERS = ("usage limit", "Usage limit", "limit reached", "credits balance is too low", "out of extra usage",
                 "hit your 5-hour limit", "hit your weekly limit", "out of usage credits")


def _retryable_failure(msg: str) -> bool:
    """A failed call worth one more try as is: not a timeout (another TIMEOUT for the same answer) and not a spent
    usage limit (it fails again at once; build.py waits for the reset)."""
    return "timed out" not in msg and not any(m in msg for m in QUOTA_MARKERS)


def run_group(cmd: list[str], *, stdin: str | None = None, cwd: pathlib.Path = REPO, timeout: int = TIMEOUT,
              env: dict[str, str] | None = None) -> subprocess.CompletedProcess:
    """subprocess.run in its own process group, so a timeout, Ctrl-C or SIGTERM kills the whole tree (agy spawns helpers).
    `env`: the child's environment (pipeline.sh passes bankedit.child_env(), which hands over a held bank lock)."""
    p = subprocess.Popen(cmd, cwd=cwd, stdin=subprocess.PIPE if stdin is not None else subprocess.DEVNULL,
                         stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, start_new_session=True, env=env)
    try:
        out, err = p.communicate(stdin, timeout=timeout)
    except BaseException as e:  # TimeoutExpired, KeyboardInterrupt, SystemExit from the SIGTERM handler
        try:
            os.killpg(p.pid, signal.SIGKILL)
        except ProcessLookupError:
            pass
        p.wait()
        if isinstance(e, subprocess.TimeoutExpired):
            raise LLMError(f"{cmd[0]} timed out after {timeout}s") from e
        raise
    return subprocess.CompletedProcess(cmd, p.returncode, out, err)


def extract_json(text: str) -> Any:
    """The first JSON object or array in a reply, tolerating code fences, log prefixes and trailing prose."""
    text = re.sub(r"```(?:json)?", "", text)
    # A backslash before a character JSON does not escape ("\\.aarp", 2026-12-07) made the whole reply invalid, and
    # the scan below then returned its first inner object instead: drop such backslashes first.
    text = re.sub(r'(?<!\\)((?:\\\\)*)\\(?=[^"\\/bfnrtu])', r"\1", text)
    dec = json.JSONDecoder()
    broken_until = -1  # a value that failed to parse: candidates inside it are its pieces, never the reply
    for m in re.finditer(r"[\[{]", text):
        if m.start() < broken_until:
            continue
        try:
            return dec.raw_decode(text, m.start())[0]
        except json.JSONDecodeError as e:
            # Malformed (trailing comma, unescaped quote, truncated): its first inner object once came back as the
            # whole reply (review, 2026-12-07). A short log prefix ("[00:00:00]") fails early and is skipped past.
            if e.pos - m.start() > 12:
                broken_until = len(text)
    raise ValueError("no JSON found in the reply")


def _log(log: pathlib.Path | None, text: str) -> None:
    if log:
        log.parent.mkdir(parents=True, exist_ok=True)
        with log.open("a") as f:
            f.write(text + "\n")


def _once(model: str, prompt: str, out_path: pathlib.Path | None, log: pathlib.Path | None,
          also_out: list[pathlib.Path] | None = None, a_model: str | None = None) -> Any:
    t0 = time.time()
    outs = ([out_path] if out_path else []) + (also_out or [])
    lean_files = model == "gemini" and bool(outs)  # both backends: no model gets file tools (2026-12-08)
    if model == "gemini":
        for o in outs:
            o.unlink(missing_ok=True)
        if A_BACKEND == "claude":
            r = claude_text(a_model or A_MODEL, inline_files(prompt, outs) if lean_files else prompt)
        else:
            r = agy_text(GEMINI_MODEL, inline_files(prompt, outs) if lean_files else prompt)
    elif model == "agy":  # Gemini whatever NULLION_A_BACKEND says: a second model family (align's readers)
        r = agy_text(GEMINI_MODEL, prompt)
    elif model == "haiku":
        r = claude_text(HAIKU_MODEL, prompt)
    elif model == "sonnet":
        r = claude_text(SONNET_MODEL, prompt)
    elif model == "opus":
        r = claude_text(OPUS_MODEL, prompt)
    else:
        raise LLMError(f"unknown model backend {model!r}")
    who = f"{model} via claude:{a_model or A_MODEL}" if model == "gemini" and A_BACKEND == "claude" else model
    _log(log, f"--- {who} call, {time.time() - t0:.0f}s, exit {r.returncode}, prompt {len(prompt)} chars, "
              f"stdout {len(r.stdout)} chars\n{r.stdout[-1500:]}\n{('stderr: ' + r.stderr[-800:]) if r.stderr.strip() else ''}")
    if r.returncode != 0:
        raise LLMError(f"{model} exited {r.returncode}: {(r.stderr or r.stdout).strip()[-400:]}")
    if lean_files:
        got = extract_json(r.stdout)
        files = got.get("files") if isinstance(got, dict) else None
        if not isinstance(files, dict):
            raise ValueError('reply must be {"files": {"<path>": <json>, ...}}')
        for o in outs:
            rel = str(o.relative_to(REPO))
            if rel not in files:
                raise ValueError(f"reply has no file {rel!r} (keys: {sorted(files)[:4]})")
            o.parent.mkdir(parents=True, exist_ok=True)
            o.write_text(json.dumps(files[rel], indent=1, ensure_ascii=False) + "\n")
        return files[str(outs[0].relative_to(REPO))]
    if out_path and out_path.exists() and out_path.stat().st_size:
        return json.loads(out_path.read_text())  # a malformed file raises ValueError (JSONDecodeError): retried
    return extract_json(r.stdout)


def call(model: str, prompt: str, validate: Callable[[Any], Any], *, out_path: pathlib.Path | None = None,
         log: pathlib.Path | None = None, retries: int = 1, also_out: list[pathlib.Path] | None = None,
         a_model: str | None = None) -> Any:
    """Ask `model`, validate, retry once with the complaint appended. Returns validate()'s return value (or the raw
    object when it returns None). For gemini, out_path is where the prompt tells the model to write its JSON."""
    err = ""
    for attempt in range(retries + 1):
        p = prompt if not err else (
            f"{prompt}\n\nYOUR PREVIOUS ANSWER WAS REJECTED: {err}\nFix exactly that and answer again in the same format.")
        try:
            obj = _once(model, p, out_path, log, also_out, a_model)  # a_model: this call's pass-A model (the plan)
            checked = validate(obj)
            return obj if checked is None else checked
        except (ValueError, KeyError, TypeError) as e:  # bad output: expected, retried once, then loud
            err = f"{type(e).__name__}: {e}"[:600]
            _log(log, f"!!! attempt {attempt + 1} rejected: {err}")
        except LLMError as e:
            # The call itself failed: retried as it was (its stderr is not a complaint about an answer, so it is never
            # pasted into the prompt), and not at all for a timeout or a spent usage limit.
            _log(log, f"!!! attempt {attempt + 1} failed: {str(e)[:600]}")
            if attempt == retries or not _retryable_failure(str(e)):
                raise
    raise LLMError(f"{model} failed after {retries + 1} attempts: {err}")


def call_text(model: str, prompt: str, validate: Callable[[str], Any], *, log: pathlib.Path | None = None,
              retries: int = 1) -> Any:
    """Like call(), for a prose reply: validate() gets the reply text (the claude CLI's timestamp prefix stripped),
    raises ValueError on a bad one (retried once with the complaint), and returns what the caller keeps."""
    if model != "haiku":
        raise LLMError("call_text supports the haiku backend (claude -p) only")
    err = ""
    for attempt in range(retries + 1):
        p = prompt if not err else f"{prompt}\n\nYOUR PREVIOUS ANSWER WAS REJECTED: {err}\nFix exactly that and answer again."
        t0 = time.time()
        r = claude_text(HAIKU_MODEL, p)
        _log(log, f"--- haiku text call, {time.time() - t0:.0f}s, exit {r.returncode}, {r.stderr.strip()[-80:]}\n{r.stdout[-1500:]}")
        if r.returncode != 0:
            failed = f"exit {r.returncode}: {(r.stderr or r.stdout).strip()[-300:]}"
            if attempt == retries or not _retryable_failure(failed):
                raise LLMError(f"{model} call failed: {failed}")
            continue  # as it was: the CLI's error is not a complaint about an answer
        text = re.sub(r"^\[\d\d:\d\d:\d\d\] ", "", r.stdout.strip())
        try:
            return validate(text)
        except ValueError as e:
            err = str(e)[:600]
            _log(log, f"!!! attempt {attempt + 1} rejected: {err}")
    raise LLMError(f"{model} failed after {retries + 1} attempts: {err}")
