# Rejected from the shading-technique Inbox

Lines inbox-triage.py judged not answers (Sonnet, then Opus on what Sonnet was unsure of). Move one back to the bank's Inbox to rescue it.

## 2026-12-18

- Texture mapping (suggested: off-by-one) — Texture mapping is a texture/sampling method, excluded by scope; not a shading technique itself.

## 2026-12-22

- BSDF (suggested: race) — BSDF is a function, not a shading technique.
- BSSRDF (suggested: heisenbug) — BSSRDF is a function/model class, not a named technique.
- Fresnel effect | Fresnel effects (suggested: npe) — Optical phenomenon; the technique is Schlick's approximation
- G-buffer (suggested: race) — A buffer used by deferred shading, not a technique itself
- GL_ARB_shadow (suggested: heisenbug) — OpenGL extension name, API-level.
- GL_ARB_shadow_ambient (suggested: heisenbug) — OpenGL extension name, API-level.
- K-correlation (suggested: heisenbug) — K-correlation is a surface roughness statistical model, not shading technique.
- Metropolis-Hastings algorithm (suggested: race) — General sampling algorithm, not a shading technique.
- Monte Carlo methods (suggested: leak) — General mathematical method, too broad.
- OPTOS formalism (suggested: heisenbug) — Solar-cell optics formalism, not rendering
- Opposition spike (suggested: heisenbug) — Optical phenomenon, not a technique.
- Path (suggested: npe) — Fragment; bare word Path from disambiguation.
- Precomputed probe solutions (suggested: heisenbug) — Descriptive phrase, not a named technique
- SSM | SSM "Simple" (suggested: heisenbug) — Ambiguous abbreviation fragment from list.
- Smooth Penumbra Transitions with Shadow Maps (suggested: race) — Long paper title a player would not type as a name
- Specular highlight (suggested: npe) — Visual effect, not a technique
- Unbiased rendering (suggested: race) — Class of renderers, not a specific technique
- Importance sampling (suggested: leak) — Sampling method for Monte Carlo integration, not itself a shading technique.
- Iridescence (suggested: race) — Optical phenomenon, not a technique
- Shader (suggested: npe) — Shader is a program type, out of scope per shading languages and shader programs.
- Soft shadows (suggested: leak) — Generic effect; named methods like PCSS are the techniques
- Specular reflection | specular reflections (suggested: npe) — Physical phenomenon, not a named technique

## 2026-12-23, taken out of play by accepted-audit.py

- Scanline rendering | Scanline — Visible-surface rasterization algorithm, not a shading technique
- Volume rendering | Volumetric rendering — Broad field of rendering volume data, not a shading technique

## 2026-12-25

- Hardware shadow mapping | Hardware Shadow Mapping [ link removed ] (suggested: leak) — the precision check: Listed on the Shadow mapping article, but it is an implementation of shadow mapping on GPU hardware, not a separate technique; an alias of shadow mapping.
- Beer shadow maps (suggested: leak) — the precision check: Not sure this exists as a named technique; the name seems to be from the model's memory with no source. Beer's law is used in deep shadow maps and volume shadows, but 'Beer shadow maps' is not an established name.
- Henyey-Greenstein phase function (suggested: race) — the precision check: A phase function (a scattering model component) rather than a shading technique; it is a function/model component used within volumetric rendering. Borderline, but closer to a function than a technique.
