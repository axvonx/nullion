# Rejected from the logging-library Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- syslog (suggested: npe) — syslog is a protocol/call/daemon, excluded by scope.

## 2026-12-07

- lumberjack (suggested: heisenbug) — Go log rotation writer; rotation is out of scope.
- NSLog (suggested: npe) — Apple logging function call, not a library.
- POCO (suggested: race) — General C++ framework, not a logging library.
- Fluent Bit (suggested: race) — Log collector, explicitly out of scope.
- abseil-py | https://github.com/abseil/abseil-py (suggested: race) — General Python common libraries, not a logging library.
- https://github.com/niieani/bash-oo-framework (suggested: heisenbug) — URL for a Bash framework, not a logging library name.
- OpenTelemetry .NET | https://github.com/open-telemetry/opentelemetry-dotnet (suggested: leak) — Telemetry SDK, not a logging library.
- OpenTelemetry Go | https://github.com/open-telemetry/opentelemetry-go (suggested: leak) — Telemetry SDK, not a logging library.
- OpenTelemetry Python | https://github.com/open-telemetry/opentelemetry-python (suggested: leak) — Telemetry SDK, not a logging library.
- OpenTelemetry Rust | https://github.com/open-telemetry/opentelemetry-rust (suggested: leak) — Telemetry SDK, not a logging library.
- whylogs | https://github.com/whylabs/whylogs (suggested: heisenbug) — ML data profiling and monitoring, not diagnostic logging.
- Java Logging Framework by the Object Guy (suggested: heisenbug) — Descriptive page-link fragment, not a clear library name.

## 2026-12-18

- debug (suggested: race) — Generic word 'debug', a log level or topic, not a library.
- Exceptionless (suggested: race) — Error and event tracking service; error trackers are out
- p6spy (suggested: heisenbug) — JDBC proxy that intercepts SQL; a tracer, not a diagnostic logging library
- PSR-3 (suggested: race) — PSR-3 is an interface specification, not a published library.
- Symfony MonologBundle | https://github.com/symfony/monolog-bundle (suggested: race) — Symfony integration bundle for Monolog, not a logging library itself
- Logrusly (suggested: heisenbug) — Logrus hook shipping logs to the Loggly service; a transport add-on
- slog-datadog (suggested: heisenbug) — slog-datadog is a handler sending logs to Datadog, a sink adapter.
- slog-loki (suggested: heisenbug) — slog-loki is a handler sending logs to Loki, a sink adapter.
- slog-sentry (suggested: heisenbug) — slog-sentry is a handler sending logs to Sentry, a sink adapter.
- slog-slack (suggested: heisenbug) — slog-slack is a handler sending logs to Slack, a sink adapter.

## 2026-12-22

- Analog (suggested: heisenbug) — Analog is a web log analyzer program, not a logging library.
- log-reload (suggested: heisenbug) — Helper that makes another Rust logger reloadable; writes nothing itself.
- log_err (suggested: heisenbug) — Helper adding log-on-unwrap methods, not a logging library.
- log documentation (suggested: heisenbug) — Documentation link text for the log crate, not a library name
- logcontrol-log (suggested: heisenbug) — Utility for controlling log levels over D-Bus, not a logging library.
- grpclog (suggested: race) — Internal logging package of grpc-go, not a standalone logging library.

## 2026-12-25

- Pulse | https://github.com/kean/Pulse (suggested: race) — the precision check: kean/Pulse is a Swift network/log inspection and viewing tool, not a leveled logging library; the alias is a URL, and the evidence is a topic page rather than a logging library list.
- slog-logrus (suggested: race) — the precision check: A slog-to-logrus adapter or bridge, a plain binding between two libraries rather than a named logging library of its own.
- slog-multi (suggested: heisenbug) — the precision check: A slog handler-composition helper (fanout, routing), not a logging library in its own right; it is a utility around slog.
- slog-zap (suggested: race) — the precision check: A slog handler that sends records to zap, a binding between two existing libraries and not a separate logging library.
- slog-zerolog (suggested: race) — the precision check: A slog handler that sends records to zerolog, a binding between two existing libraries and not a separate logging library.
- Napier (suggested: heisenbug) — the precision check: I am not sure a logging library called Napier exists. The AAkira/Napier project is an Kotlin Multiplatform logger, but the evidence is memory-only, and the Wikipedia page is only a disambiguation of namesakes. Unsure it is real, so reject.
