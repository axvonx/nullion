// libraries/y-3t: the approved long room (libraries/y, title T1) as a 3D scene: the same hall, camera, light, beam and dust, built as meshes, so props
// and critters can stand in it as in every other layer, and it can be drawn at any size. Metres are the hall's units x 4.5 (the eye at 1.62 m).
// The room's own look stays what the owner approved: its shader is y.js's rules (materials, light, beam, flat fills, ramps) worked out per pixel from the place
// in the hall. It writes finished palette colours (three/kit.js `exact`); props and critters take the kit's ordinary lights and bands and cast shadows on the room.
{
const K = T3, { THREE, V } = K, L = SCENES['libraries/a2'].lib, Y0 = SCENES['libraries/y'], VID = 'libraries/y-3t';
const P0 = Y0.thumbs[0], G = L.geom(P0), BEAM = L.beamOf(G), S = 4.5, EYE = G.hf * S;
const at = (X, Y, Z) => [X * S, EYE - Y * S, Z * S]; // the hall's units (y down, from the eye) -> scene metres
const RAMPS = Object.fromEntries(Object.entries(Y0.rampsGame ?? Y0.ramps).filter(([n]) => !n.startsWith('critter-')));
const NAMES = Object.keys(RAMPS), RIDX = Object.fromEntries(NAMES.map((n, i) => [n, i])), idn = (n) => 'R_' + n.replace('~', '_');
const FL = (v) => { const s = String(+v.toFixed(6)); return /[.e]/.test(s) ? s : s + '.0'; };
const KIND = { FLOOR: 1, VAULT: 2, CASE: 3, PIERF: 4, PIERS: 5, BAL: 6, SOFF: 7, CORN: 8, END: 9, LAMP: 95, PLAIN: 96, TITLE: 97, CART: 98, LADDER: 99 };
const LAMPS = []; // as a.js lampList: a wall lamp a bay on each side, none in the cursor's lane
for (const side of [-1, 1]) for (let k = 1; k < 7; k++) { const Z = G.B * (k + 0.5), X = side * (G.A - G.pd - 0.03), Y = G.gY + G.st + 0.14, sx = G.vx + (G.f * X) / Z; if (Z > G.zE - 0.3 || sx < 2 || sx > W - 2 || (sx > 120 && sx < 180)) continue; LAMPS.push({ X, Y, Z, k: k + side * 10 }); }

// ---- the room's shader --------------------------------------------------------------------------------------------------------
const GLSL = `
${NAMES.map((n, i) => `#define ${idn(n)} ${i}`).join('\n')}
${Object.entries(KIND).map(([n, i]) => `#define K_${n} ${i}`).join('\n')}
#define HF ${FL(G.hf)}
#define HS ${FL(G.hs)}
#define GY ${FL(G.gY)}
#define ST ${FL(G.st)}
#define BH ${FL(G.bh)}
#define PD ${FL(G.pd)}
#define PW ${FL(G.pw)}
#define BAY ${FL(G.B)}
#define CH ${FL(G.ch)}
#define SH ${FL(G.sh)}
#define ZE ${FL(G.zE)}
#define ROSE ${FL(G.rose)}
#define WINY ${FL(L.winY(G))}
#define SUNX ${FL(G.sun)}
const vec3 BC = vec3(${BEAM.C.map(FL).join(', ')}), BU = vec3(${BEAM.u.map(FL).join(', ')});
const float BR = ${FL(BEAM.R)}, LT = GY + ST;
const vec3 LAMP[${LAMPS.length}] = vec3[](${LAMPS.map((l) => `vec3(${FL(l.X * 0.97)}, ${FL(l.Y)}, ${FL(l.Z)})`).join(', ')});
uniform sampler2D tRamp, tMeta, tTitle; uniform int kind, ramp0; uniform float tone0, tex, lit, s2, richDim, step2, time, ladderZ, cartX, resW; uniform vec4 feet; uniform vec2 tSize;
varying vec3 vW, vN3; varying float vK; varying vec2 vUvT;
#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
float h2(int x, int y) { int h = x * 374761393 + y * 668265263; uint u = uint(h); u = (u ^ (u >> 13)) * 1274126177u; return float(u ^ (u >> 16)) / 4294967296.0; }
float h2(float x, float y) { return h2(int(floor(x + 0.0001)), int(floor(y + 0.0001))); }
float vn(float x, float y) { vec2 i = floor(vec2(x, y)), f = vec2(x, y) - i; f = f * f * (3.0 - 2.0 * f); int a = int(i.x), b = int(i.y); return mix(mix(h2(a, b), h2(a + 1, b), f.x), mix(h2(a, b + 1), h2(a + 1, b + 1), f.x), f.y); }
float c01(float v) { return clamp(v, 0.0, 1.0); }
float pierC(float Z) { return floor((Z - BAY * 0.5) / BAY + 0.5) * BAY + BAY * 0.5; }
int R; float T, GLOW; int GR; // the pixel's ramp, its tone, its own light and that light's ramp
void put(int r, float t) { R = r; T = t; }
int rose(float X, float Y) { // 0 wall, 1 glass, 2 tracery
  float cy = WINY, r = length(vec2(X, Y - cy)); if (r > ROSE) return 0; if (r > ROSE - 0.06) return 2;
  float th = atan(Y - cy, X), a = fract(th / (2.0 * PI) * 12.0); bool sp = min(a, 1.0 - a) * (2.0 * PI / 12.0) * r < 0.025;
  if (r < 0.1) return r < 0.06 ? 1 : 2; if (abs(r - ROSE * 0.55) < 0.025) return 2; return sp ? 2 : 1;
}
int accent(int k) { ${['tan', 'calf', 'oxblood', 'morocco', 'vellum', 'olive', 'bottle', 'navy', 'ebony', 'oxblood'].map((n, i) => `if (k == ${i}) return ${idn(n)};`).join(' ')} return R_tan; }
int spine(float bi, float row, float salt) {
  float block = h2(floor(bi / 6.0) + row * 17.0 + salt * 3.0, 63.0), own = h2(bi * 7.0 + row * 13.0 + salt, 41.0), h = h2(bi, row + 11.0 + salt) < 0.6 ? block : own;
  if (h < 0.62) return R_tan; if (h < 0.76) return R_calf; return accent(2 + int(floor((h - 0.76) / 0.24 * 8.0)) % 8);
}
void books(float along, float Y, float key, float fp) { // a wall of books: shelves, spines, gilt
  float px = SH / fp, row = floor((Y - LT) / SH), v = (Y - LT) / SH - row; bool shelf = v > 0.86;
  if (Y > HF - 0.06) { put(R_pier, -0.05); return; }
  if (Y < LT && Y > GY - BH - 0.04) { put(R_pier, -0.1); return; }
  if (px < 2.2) { float cell = floor(along / max(0.05, fp * 2.6)); int nm = accent(int(floor(h2(cell + key * 5.0, row + 3.0) * 10.0)) % 10); if (nm == R_vellum || nm == R_olive || nm == R_ebony || nm == R_navy) nm = R_tan;
    put(nm, -0.12 + (shelf ? -0.08 : 0.0) + (h2(key * 7.0 + row, 3.0) - 0.5) * 0.12 + (h2(cell, row * 3.0 + key) - 0.5) * 0.08); return; }
  if (shelf) { put(R_pier, 0.04); return; }
  const float bw = 0.012; float bi = floor(along / bw + (tex > 0.5 ? vn(row * 3.1, along * 9.0) * 0.8 : 0.0)), hb = h2(bi * 13.0 + row, key * 31.0), top = 0.1 + h2(bi, row + 99.0) * h2(bi + 5.0, row) * 0.3;
  float extra = h2(bi * 3.0 + 1.0, row + 7.0) < 0.5 ? h2(bi + 2.0, row * 5.0 + key) * 0.09 : 0.0;
  if (v < top) { put(R_gap, 0.0); return; } if (tex < 0.5) { put(R_tan, -0.08); return; }
  if (v < top + extra || h2(bi * 5.0, row * 3.0 + key) < 0.02) { put(R_pier, -0.12); return; }
  int nm = spine(bi, row, key); float edge = fract(along / bw), wpx = bw / fp, bandY = top + extra + (1.0 - top - extra) * 0.18; bool plain = nm == R_tan || nm == R_calf;
  put(nm, (plain ? 0.0 : 0.1) + (h2(bi, row * 7.0) - 0.5) * 0.1 + (0.5 - abs(edge - 0.5)) * 0.1); if (edge < 0.18 && fp < bw * 0.6) T -= 0.1;
  if (nm != R_vellum) {
    if (abs(v - bandY) < 0.05 && wpx >= 1.4 && px > 3.5) { put(R_gilt, -0.02); return; }
    if (v > 0.78 && v < 0.84 && hb > 0.5 && wpx >= 1.4 && px > 3.5) { put(R_gilt, -0.04); return; }
    if (wpx >= 2.6 && hb > 0.35 && edge > 0.28 && edge < 0.72 && v > bandY + 0.1 && v < bandY + 0.55 && px > 4.5 && h2(bi * 3.0 + floor((v - bandY) * min(px, 14.0) / 1.6), 17.0) > 0.5) { put(R_gilt, -0.08); return; }
    if ((plain || nm == R_oxblood) && hb > 0.55 && v > bandY + 0.08 && v < bandY + 0.22 && px > 4.5) put(R_vellum, -0.12);
  }
  if (v > 0.74) T -= 0.06 * (v - 0.74) / 0.12;
}
void material(vec3 p, float fp) {
  float X = p.x, Y = p.y, Z = p.z, c = pierC(Z), side = X < 0.0 ? 0.0 : 1.0, bay = floor((Z - BAY * 0.5) / BAY + 0.5) * 2.0 + side; R = ramp0; T = tone0; GLOW = 0.0; GR = R_glass;
  if (kind == K_FLOOR) {
    if (abs(X) > 1.0 - PD) { put(R_pier, -0.15); return; }
    float board = floor((X + 3.0) / 0.11), near = c01(1.6 - fp / 0.012), au = abs(X); bool seam = abs(fract((X + 3.0) / 0.11) - 0.5) > 0.45; put(R_floor, -0.05); if (tex < 0.5) return;
    T += (h2(board, 3.0) - 0.5) * 0.12 * near + (seam && fp < 0.016 ? -0.14 : 0.0);
    if (fp < 0.016 && fract(Z / 0.7 + h2(board, 9.0)) * 0.7 < 0.012 * Z * Z) T -= 0.14;
    near = c01(1.5 - fp / 0.014);
    if (au < 0.1) { // the runner
      float u = au / 0.1; int nm = R_carpet; float t = -0.02 + (h2(floor(X * 30.0), floor(Z * 30.0)) - 0.5) * 0.05 * near;
      if (0.1 / fp > 4.0) { if (u > 0.9) t = -0.18; else if (u > 0.8) { nm = R_gilt; t = -0.05; } else if (u > 0.74) t = -0.2; else { float d = abs(fract(u * 3.0) - 0.5) + abs(fract(Z / 0.34) - 0.5); if (d < 0.26) t += 0.12; if (d < 0.1) { nm = R_gilt; t = -0.12; } } }
      put(nm, t); return; }
    if (au < 0.125 && fp < 0.02) { put(R_gilt, -0.12); return; }
    T += ((vn(X * 38.0, Z * 1.6) - 0.5) * 0.08 + (vn(X * 90.0, Z * 6.0) - 0.5) * 0.04) * near; return; }
  if (kind == K_VAULT) {
    float dz = abs(Z - c), th = atan(Y + HS, X), bi = floor(th / (PI / 30.0)); put(R_oak, 0.02);
    if (dz < 0.045) { put(R_pier, 0.0); return; }
    if (tex > 0.5) T += (fp < 0.03 && mod(bi, 2.0) < 0.5 ? -0.12 : 0.0) + (h2(bi, 5.0) - 0.5) * 0.08 + (vn(th * 40.0, Z * 1.1) - 0.5) * 0.1 * c01(1.6 - fp / 0.03); return; }
  if (kind == K_CASE || kind == K_PIERS) {
    float along = kind == K_CASE ? Z : abs(X), u = (Z - c) / BAY; bool frame = false;
    if (kind == K_CASE) { if (abs(u) < 0.02 + PW / BAY) { put(R_pier, 0.0); frame = true; } else if (abs(u) > 0.49 && SH / fp > 2.0) { put(R_pier, -0.05); frame = true; } }
    else { float w = (1.0 - abs(X)) / PD; if (w > 0.72 || w < 0.06) { put(R_pier, w > 0.72 ? -0.02 : -0.06); frame = true; } }
    if (!frame) books(along, Y, kind == K_CASE ? bay : bay + 500.0, fp);
    if (tex < 0.5 || R != R_pier) return;
    T += (vn(along * 6.0, Y * 120.0) - 0.5) * 0.14 * c01(1.5 - fp / 0.02);
    if (kind == K_CASE && Y > HF - 0.4 && Y < HF - 0.08) { float au = abs(u), alc = floor(Z / BAY + 0.5); // glazed doors on some lower bays
      if (h2(alc * 3.0 + side, 21.0) > 0.55 && au > 0.14 && au < 0.47) { float wF = max(0.011, fp * 0.9), ed = min(au - 0.14, 0.47 - au) * BAY, yd = min(Y - (HF - 0.4), HF - 0.08 - Y); if (ed < wF || yd < wF || abs(au - 0.305) * BAY < wF * 0.6 || abs(Y - (HF - 0.24)) < wF * 0.6) put(R_gilt, -0.08); } }
    return; }
  if (kind == K_PIERF) { float u = (Z - c) / PW; put(R_pier, 0.02); if (tex < 0.5) return; if (fp < 0.02 && abs(fract(u * 2.5) - 0.5) < 0.12) T -= 0.08;
    if (abs(u) < 0.3 && fp < 0.016) { float v = fract((Y - LT) / SH); if (Y > LT && Y < HF - 0.08 && v > 0.4 && v < 0.56) { put(R_gilt, -0.02); return; } }
    if (Y > HF - 0.13 && Y < HF - 0.095) { put(R_gilt, -0.08); return; } T += (vn(Z * 160.0, Y * 5.0) - 0.5) * 0.14 * c01(1.5 - fp / 0.02); return; }
  if (kind == K_BAL) { put(R_pier, 0.02); if (Y < GY - BH + 0.025) { put(R_oak, 0.04); if (tex > 0.5) T += (vn(Z * 8.0, Y * 60.0) - 0.5) * 0.12; return; }
    if (tex < 0.5) return; if (Y <= GY && fp < 0.03 && fract(Z / 0.05) < 0.45) T = -0.2; if (abs(Z - c) < 0.035) put(R_gilt, 0.0); return; }
  if (kind == K_SOFF) { put(R_pier, -0.2); return; }
  if (kind == K_CORN) { float q = (Y + HS) / CH; if (tex < 0.5) { put(R_oak, q < 0.29 ? 0.05 : -0.05); return; } put(R_plaster, q < 0.2 ? 0.16 : q < 0.35 ? -0.22 : q < 0.58 ? (fract(Z / 0.045) < 0.5 ? 0.12 : -0.18) : 0.04); return; }
  if (kind == K_END) { int w = rose(X, Y); if (w == 1) { if (lit < 0.5) { put(R_vellum, 0.1); return; } R = R_lead; GLOW = 0.5 + (tex > 0.5 ? vn(X * 14.0, Y * 14.0) * 0.35 : 0.2); return; } if (w == 2) { put(R_lead, 0.0); return; }
    float t = -0.08 + (abs(fract(X / 0.25) - 0.5) > 0.44 ? -0.12 : 0.0), rr = length(vec2(X, Y - WINY)); put(Y < -HS ? R_oak : R_pier, t); if (tex < 0.5) return;
    if (Y < -HS) { if (rr < ROSE + 0.07 && rr > ROSE + 0.02) put(R_plaster, 0.18); else if (rr < ROSE + 0.11 && rr > ROSE + 0.07) put(R_plaster, -0.2); else put(R_plaster, t + 0.04 + (vn(X * 24.0, Y * 24.0) - 0.5) * 0.1); return; }
    if (Y > HF - 0.26) { put(R_oak, t + (abs(fract(X / 0.25) - 0.5) > 0.4 ? -0.12 : 0.04) + (Y > HF - 0.265 && Y < HF - 0.235 ? 0.14 : 0.0)); return; }
    float d = abs(fract(X / 0.2) - 0.5) + abs(fract((Y - 0.1) / 0.24) - 0.5); put(R_damask, t + (d < 0.3 ? 0.1 : d < 0.4 ? -0.04 : -0.1)); return; }
  if (kind == K_LAMP) { GLOW = lit > 0.5 ? 0.42 + 0.14 * (0.5 + 0.5 * sin(time / 7.0 * 2.0 * PI + vK * 1.7)) : 0.0; return; }
}
float sunAt(vec3 p, bool tracery) { // 1 in the sunbeam, a quarter behind the rose's tracery, 0 outside
  vec3 q = p - BC; float a = dot(q, BU); if (a <= 0.0 || length(q - a * BU) >= BR) return 0.0; if (!tracery) return 1.0; float k = -q.z / BU.z; return rose(p.x + BU.x * k, p.y + BU.y * k) == 2 ? 0.25 : 1.0; }
float mirrorBeam(vec3 p, vec3 d) { // the length of sunlit air the polished floor mirrors
  vec3 w = p - BC, e = vec3(d.x, -d.y, 1.0); float wu = dot(w, BU), du = dot(e, BU); vec3 wp = w - wu * BU, dp = e - du * BU; float a = dot(dp, dp), b = 2.0 * dot(wp, dp), c = dot(wp, wp) - BR * BR, D = b * b - 4.0 * a * c; if (a < 1e-9 || D <= 0.0) return 0.0;
  float s = sqrt(D), s0 = max(0.0, (-b - s) / (2.0 * a)), s1 = (-b + s) / (2.0 * a); if (du > 1e-9) s0 = max(s0, -wu / du); else if (du < -1e-9) s1 = min(s1, -wu / du); else if (wu < 0.0) return 0.0; s1 = min(s1, ZE - p.z - 0.05); return s1 > s0 ? (s1 - s0) * length(e) : 0.0; }
vec4 meta(int r) { return texelFetch(tMeta, ivec2(r, 0), 0); } // steps, warm ramp, quiet ramp, quiet scale
vec3 col(int r, float k) { return texelFetch(tRamp, ivec2(int(k + 0.5), r), 0).rgb; }
float bayer(vec2 a) { ivec2 p = ivec2(a) & 3; int m[16] = int[16](0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5); return (float(m[p.y * 4 + p.x]) + 0.5) / 16.0 - 0.5; }
void main() {
  vec3 p = vec3(vW.x / ${FL(S)}, (${FL(EYE)} - vW.y) / ${FL(S)}, -vW.z / ${FL(S)}); float X = p.x, Y = p.y, Z = p.z; vec3 d = vec3(X / Z, Y / Z, 1.0), N = normalize(vN3); N = vec3(N.x, -N.y, -N.z);
  float fp = Z * (300.0 / resW) / ${FL(G.f)}; if (kind == K_VAULT) N = vec3(-X, -(Y + HS), 0.0);
  float I = 0.7, warm = 0.0; bool room = kind < 90; material(p, fp);
  if (kind == K_TITLE) { // the hanging nameboard: a gilt moulding, gilt capitals, each stroke's cut shadow down and right of it
    vec2 q = floor(vUvT * tSize); q.y = tSize.y - 1.0 - q.y; float on = texelFetch(tTitle, ivec2(q), 0).r, up = q.x + 1.0 < tSize.x && q.y + 1.0 < tSize.y ? texelFetch(tTitle, ivec2(q) + 1, 0).r : 0.0;
    if (q.x < 0.5 || q.y < 0.5 || q.x > tSize.x - 1.5 || q.y > tSize.y - 1.5) { put(R_tgilt, q.y > tSize.y - 1.5 || q.x > tSize.x - 1.5 ? -0.34 : -0.2); I = 0.86; }
    else if (on > 0.5) { put(R_tgilt, 0.0); I = 0.86; } else { put(R_tboard, (up > 0.5 ? -0.14 : -0.04) + (vn(q.x * 0.4, q.y * 3.0) - 0.5) * 0.06); I = 0.3; }
  }
  if (kind == K_PLAIN) I = 0.35;
  bool own = kind == K_TITLE || kind == K_PLAIN;
  if (lit > 0.5 && !own) {
    vec3 lw = vec3(0.0, WINY, ZE - 0.2) - p, sd = normalize(vec3(0.45 * SUNX, -1.0, 0.25)); float ld = max(length(lw), 1e-4), w = 0.6 * max(0.0, dot(N, lw) / ld) / (1.0 + (ld / 4.0) * (ld / 4.0)), s = 0.42 * max(0.0, dot(N, sd));
    if (kind == K_CASE) { float zn = ceil((Z + PW - BAY * 0.5) / BAY) * BAY + BAY * 0.5 - PW - Z; if (zn > 0.0 && zn < PD * 0.9) w *= 0.45; s = s * (X * SUNX < 0.0 ? 1.0 : 0.6) + 0.24; }
    if (kind == K_SOFF) { w *= 0.4; s = 0.0; } if (kind == K_PIERS) s = 0.08 + 0.2 * c01(Z / 2.6) + 0.1 * c01((Y + 0.2) / 0.6);
    if (kind == K_CASE || kind == K_PIERS) s *= 0.5 + 0.5 * c01((Z - 0.4) / 2.4); if (kind == K_FLOOR) { s *= 0.3; w *= 0.8; }
    I = (${FL(P0.amb ?? 0.3)} + w + s) * (kind == K_FLOOR ? (0.62 + 0.38 * c01(Z / 3.0)) * (1.0 - 0.3 * X * X) : 1.0); if (kind == K_CASE || kind == K_PIERS) I *= 0.7 + 0.3 * c01((Z - 0.5) / 1.6);
    float bd = floor((X + 3.0) / 0.11), pl = floor(Z / 0.7 + h2(bd, 9.0)), gl = h2(bd * 7.0 + pl, 5.0);
    if (kind == K_FLOOR) { float zr = ZE - Z, rX = X + d.x * zr + (tex > 0.5 ? (vn(X * 3.0, Z * 0.3) - 0.5) * 0.08 : 0.0), rY = Y - d.y * zr, k = c01(1.0 - abs(rX) / (ROSE * 0.6)) * c01(1.0 - abs(rY - WINY) / (ROSE * 4.0)), fade = c01((Z - 2.2) / 1.4); I += 0.32 * k * (tex > 0.5 ? 0.35 + 0.9 * gl : 1.0) * fade; w += 0.3 * k * fade; }
    if (kind == K_END && GLOW == 0.0) I += 0.35 * max(0.0, 1.0 - length(vec2(X, Y - WINY)) / 1.6) + 0.1;
    if (kind == K_LADDER) I = max(I, 0.62); if (kind == K_CART) I = max(I, 0.55);
    for (int k = 0; k < ${LAMPS.length}; k++) { float q = length(LAMP[k] - p); if (q < 0.5) { float c = 0.2 * (1.0 - q / 0.5) * (1.0 - q / 0.5); I += c; w += c; } }
    warm = I > 0.0 ? c01(w * 1.25 / I) : 0.0;
    if (kind == K_FLOOR) { I *= 1.0 - 0.1 * c01((abs(X) - 0.55) / 0.4);
      if (R != R_carpet && Z > 0.7) { float len = mirrorBeam(p, d); if (len > 0.15) { float a = 0.3 * c01(len / 0.9) * (tex > 0.5 ? 0.4 + 0.8 * gl : 1.0) * c01((Z - 0.7) / 0.9), I0 = I; I += a; warm = c01((warm * I0 + a * 1.2) / I); } }
      float dz = 3.0 * Z * Z / (${FL(G.f)} * HF); if ((abs(X - feet.x) < 0.02 && ((Z < feet.y && Z > feet.y - dz) || (Z < feet.z && Z > feet.z - dz))) || (abs(X - cartX) < 0.14 && Z < feet.w && Z > feet.w - dz)) I *= 0.55; }
    else if (kind == K_CASE || kind == K_PIERS || kind == K_PIERF) { float m = 1.0; if (Y > LT) m *= 0.8 + 0.2 * c01((Y - LT) / 0.18); m *= 0.86 + 0.14 * c01((HF - Y) / 0.14); if (kind == K_CASE && fract((Y - LT) / SH) > 0.86) m *= 0.9; I = I * max(m, 0.9) + 0.07; }
    float sun = sunAt(p, tex > 0.5); if (sun > 0.0 && (kind == K_FLOOR || kind >= 98)) { float a = 0.55 * sun * max(0.0, -dot(N, BU)), I0 = I; I += a; warm = c01((warm * I0 + a * 1.2) / I); }
    if (room) I *= mix(0.5, 1.0, getShadowMask()); // what stands in the room shades it; the room itself casts nothing
  }
  float pos; bool glow = GLOW > 0.06; if (glow) { R = GR; pos = min(1.0, GLOW); }
  else {
    float len = 0.0;
    if (lit > 0.5) { // the air in the beam
      float ru = dot(d, BU); vec3 rp = d - ru * BU, Cp = BC - dot(BC, BU) * BU; float a = dot(rp, rp), b = -2.0 * dot(rp, Cp), D = b * b - 4.0 * a * (dot(Cp, Cp) - BR * BR);
      if (D > 0.0) { float s = sqrt(D), z0 = (-b - s) / (2.0 * a), z1 = (-b + s) / (2.0 * a), cu = dot(BC, BU); if (ru < 0.0) z1 = min(z1, cu / ru); else z0 = max(z0, cu / ru); z0 = max(z0, 0.3); z1 = min(z1, Z - 0.01);
        if (z1 > z0) { len = (z1 - z0) * length(d); float near = c01(1.0 - dot(d * ((z0 + z1) * 0.5) - BC, BU) / 1.4); if (tex > 0.5 && near > 0.0) { float l = 0.0; for (int k = 0; k < 6; k++) if (sunAt(d * (z0 + (float(k) + 0.5) / 6.0 * (z1 - z0)), true) == 1.0) l += 1.0; len *= 1.0 - near * 0.7 * (1.0 - l / 6.0); } } }
      if (kind == K_END && rose(X, Y) != 0) len = 0.0; }
    if (warm > 0.45 && I > 0.5 && meta(R).y >= 0.0) R = int(meta(R).y + 0.5);
    float raw = min(1.0, I * 0.9 + T); int rq = s2 > 0.5 && meta(R).z >= 0.0 ? int(meta(R).z + 0.5) : R; float sc = s2 > 0.5 ? meta(R).w : 1.0;
    float bg = col(rq, clamp(floor(raw * sc * meta(rq).x + 0.5), 0.0, meta(rq).x)).r * 3.0, tgt = max(bg, min(2.0, bg + (len > (s2 > 0.5 ? 0.75 : 0.5) ? 1.0 : 0.0)));
    if (len >= 0.05 && tgt > bg + 0.02) { R = R_shaft; pos = tgt / 3.0; } else pos = raw + (0.32 - raw) * c01(Z / ZE) * 0.4;
  }
  if (s2 > 0.5) { pos *= meta(R).w; if (meta(R).z >= 0.0) R = int(meta(R).z + 0.5); }
  float n = meta(R).x, v = pos * n; if (!glow) { float q = floor(v + 0.5); v = q + (v - q) * 0.2; }
  vec3 c = col(R, clamp(floor(v + bayer(vec2(gl_FragCoord.x, resW * 170.0 / 300.0 - gl_FragCoord.y)) * 0.55 + 0.5), 0.0, n));
  if (richDim < 1.0) { vec3 q = c * richDim, best = c; float bd = 1e9; for (int k = 0; k <= int(n + 0.5); k++) { vec3 e = col(R, float(k)), g = q - e; float l = g.r * g.r * 3.0 + g.g * g.g * 4.0 + g.b * g.b * 2.0; if (l < bd) { bd = l; best = e; } } c = best; }
  gl_FragColor = vec4(mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c)), 1.0);
}`;
const VERT = `attribute float aK; varying vec3 vW, vN3; varying float vK; varying vec2 vUvT;
#include <common>
#include <shadowmap_pars_vertex>
void main() { vK = aK; vUvT = uv; vec3 transformed = position, objectNormal = normal, transformedNormal = normalMatrix * normal;
  vec4 worldPosition = modelMatrix * vec4(transformed, 1.0); vW = worldPosition.xyz; vN3 = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * worldPosition;
  #include <shadowmap_vertex>
}`;

// ---- the ramps as a texture, with the page's in-between shades ---------------------------------------------------------------------
const TEXES = new Map();
function rampTex(depth) {
  if (TEXES.has(depth)) return TEXES.get(depth);
  const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }, un = (v) => Math.round(255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055)), n = NAMES.length, w = 64, st = 2 ** depth, d = new Uint8Array(w * n * 4), m = new Float32Array(n * 4);
  window.SP_KIT_COLOURS ??= new Set();
  NAMES.forEach((name, r) => {
    const a = RAMPS[name].map(K.hx), o = [a[0]]; for (let k = 1; k < a.length; k++) for (let j = 1; j <= st; j++) o.push(j === st ? a[k] : a[k].map((v, c) => un(lin(a[k - 1][c]) * (1 - j / st) + lin(v) * (j / st))));
    if (o.length > w) throw new Error(`${VID}: ramp ${name} has ${o.length} shades`); o.forEach((c, k) => { d.set([...c, 255], (r * w + k) * 4); window.SP_KIT_COLOURS.add((c[0] << 16) | (c[1] << 8) | c[2]); });
    const own = RIDX[name + '~s2'] !== undefined, base = name.replace(/~(w|s2)$/, ''); m.set([o.length - 1, RIDX[name + '~w'] ?? -1, RIDX[name + '~s2'] ?? -1, own || name.endsWith('~s2') ? 1 : Y0.s2[name] ?? Y0.s2[base] ?? Y0.s2.default], r * 4);
  });
  const t = new THREE.DataTexture(d, w, n, THREE.RGBAFormat), q = new THREE.DataTexture(m, n, 1, THREE.RGBAFormat, THREE.FloatType); t.needsUpdate = q.needsUpdate = true; const out = { t, q }; TEXES.set(depth, out); return out;
}

// ---- the bands of what stands in the room (the room is band 0, matched by its own shader) -------------------------------------------
const R = { wood: K.ramp('#2c0c04', '#a05828', '#f0b870'), brass: K.ramp('#2c1c08', '#b88428', '#fff0a8'), paper: K.ramp('#4c3820', '#d8c498', '#fffbe8'), leather: K.ramp('#200808', '#8c3020', '#e08868'), cloth: K.ramp('#180c2c', '#5a48a0', '#b8b0f0'), iron: K.ramp('#14100c', '#5c5450', '#b8b0a8'), glass: K.ramp('#0c1c2c', '#3c7a9c', '#c8f0ff'), enamel: K.ramp('#303444', '#e4e8f0', '#ffffff'), green: K.ramp('#04140c', '#2c7048', '#98d8a0'), glow: K.ramp('#3c1c08', '#e89030', '#fff0b0') };
// the critters' own colours, from the game's bookworms: three bodies and the covers of the books on their heads
const CRIT = ['#e6c785', '#7ec8e3', '#d990a8', '#c0392b', '#2e6fb7', '#2f8f5b'].map((c) => K.ramp('#' + [1, 3, 5].map((i) => Math.round(parseInt(c.slice(i, i + 2), 16) * 0.3).toString(16).padStart(2, '0')).join(''), c, '#ffffff', 5));
const BANDS = [{ name: 'room', ramp: 'tan', ramps: [RAMPS.tan], cool: false }, ...Object.entries(R).map(([name, r]) => ({ name, ramp: 'tan', ramps: [r], cool: false, s2s: 0.86 })), { name: 'critter', ramp: 'tan', ramps: [...CRIT, ['#141018', '#2a2430']], cool: false, s2s: 0.86 }];

// ---- the hall ------------------------------------------------------------------------------------------------------------------------
let WLD = null, PAL = null, ZB = null;
const LADDER_X = [G.ladder * (G.A - G.pd - 0.03), G.ladder * (G.A - G.pd - 0.3)], LADDER_TOP = G.gY + G.st + 0.02, LADDER_W = 0.13, CART_Z = G.zE - 0.7;
function ladderZ(t) { // as a.js: two bays down the hall and back, eased, a small overshoot that settles; 18 s
  const ph = ((t % 18) + 18) % 18, a = G.B * 2, b = G.B * 4, move = (p) => (p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2) + (p > 0.8 ? Math.sin((p - 0.8) / 0.2 * Math.PI) * 0.025 : 0);
  return ph < 1 ? a : ph < 7 ? a + (b - a) * move((ph - 1) / 6) : ph < 10 ? b : ph < 16 ? b + (a - b) * move((ph - 10) / 6) : a;
}
function cartX(t) { const ph = ((t % 26) + 26) % 26, e = (p) => (p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2); return ph < 9 ? -0.45 + 0.9 * e(ph / 9) : ph < 13 ? 0.45 : ph < 22 ? 0.45 - 0.9 * e((ph - 13) / 9) : -0.45; }
const GL5 = { L: '#....|#....|#....|#....|#....|#....|#####', I: '###|.#.|.#.|.#.|.#.|.#.|###', B: '####.|#...#|#...#|####.|#...#|#...#|####.', R: '####.|#...#|#...#|####.|#.#..|#..#.|#...#', A: '.###.|#...#|#...#|#####|#...#|#...#|#...#', E: '#####|#....|#....|####.|#....|#....|#####', S: '.####|#....|#....|.###.|....#|....#|####.' }; // the sign-writer's 5 x 7 capitals, as in y.js
function world() {
  if (WLD) return WLD;
  PAL = K.palette(BANDS, { mode: 'full' });
  K.renderer().debug.onShaderError = (gl, prog, vs, fs) => { throw new Error(`${VID}: a shader does not compile: ${gl.getShaderInfoLog(vs)} ${gl.getShaderInfoLog(fs)}`); }; // three.js only logs it, and the room would be black
  const scene = new THREE.Scene(), U = THREE.UniformsUtils.merge([THREE.UniformsLib.lights, {}]), g = {}; // g: the uniforms every room material shares
  for (const [k, v] of Object.entries({ tRamp: null, tMeta: null, tex: 1, lit: 1, s2: 0, richDim: 1, step2: 0, time: 0, resW: W, cartX: 0, feet: new THREE.Vector4() })) g[k] = { value: v };
  const mats = new Map(), room = (kind, ramp = 'pier', tone = 0, extra = {}) => {
    const key = [kind, ramp, tone].join(); if (mats.has(key) && !Object.keys(extra).length) return mats.get(key); if (RIDX[ramp] === undefined) throw new Error(`${VID}: no ramp ${ramp}`);
    const m = new THREE.ShaderMaterial({ uniforms: { ...THREE.UniformsUtils.clone(U), ...g, kind: { value: kind }, ramp0: { value: RIDX[ramp] }, tone0: { value: tone }, tTitle: { value: null }, tSize: { value: new THREE.Vector2(1, 1) }, ladderZ: { value: 0 }, ...extra }, vertexShader: VERT, fragmentShader: GLSL, lights: true });
    m.userData.band = 0; m.userData.onFlags = () => {}; mats.set(key, m); return m;
  };
  const mesh = (geo, m, k = 0) => { const n = geo.attributes.position.count; geo.setAttribute('aK', new THREE.BufferAttribute(new Float32Array(n).fill(k), 1)); if (!geo.attributes.uv) geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2)); const me = new THREE.Mesh(geo, m); me.receiveShadow = true; return me; };
  const HALL = new THREE.Group(); scene.add(HALL);
  // one flat face from four corners in the hall's units; `face`: the way it looks (hall units, y down)
  const quads = new Map(), quad = (kind, pts, face) => { const a = quads.get(kind) ?? quads.set(kind, { p: [], n: [] }).get(kind), q = pts.map((c) => V(...at(...c))), n = new THREE.Vector3(face[0], -face[1], -face[2]), w = q[1].clone().sub(q[0]).cross(q[2].clone().sub(q[0])).dot(n) > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]; for (const i of w) { a.p.push(q[i].x, q[i].y, q[i].z); a.n.push(n.x, n.y, n.z); } };
  const zN = 0.12, zF = G.zE;
  quad(KIND.FLOOR, [[-1, G.hf, zN], [1, G.hf, zN], [1, G.hf, zF], [-1, G.hf, zF]], [0, -1, 0]);
  quad(KIND.END, [[-1, G.hf, zF], [1, G.hf, zF], [1, -2, zF], [-1, -2, zF]], [0, 0, -1]);
  for (const s of [-1, 1]) {
    const xg = s * (G.A - G.gd), xc = s * (G.A - G.cd), xp = s * (G.A - G.pd), yb = G.gY + G.st, long = (kind, x, y0, y1) => quad(kind, [[x, y0, zN], [x, y0, zF], [x, y1, zF], [x, y1, zN]], [-s, 0, 0]), flat = (kind, x0, x1, y, up) => quad(kind, [[x0, y, zN], [x1, y, zN], [x1, y, zF], [x0, y, zF]], [0, up, 0]);
    long(KIND.CASE, s, -G.hs, G.hf);                                                         // the wall of cases
    long(KIND.BAL, xg, G.gY - G.bh, yb); flat(KIND.SOFF, xg, s, yb, 1);                       // the gallery: its front and its underside
    quad(KIND.BAL, [[xg + s * 0.02, G.gY - G.bh, zN], [xg + s * 0.02, G.gY - G.bh, zF], [xg + s * 0.02, G.gY, zF], [xg + s * 0.02, G.gY, zN]], [s, 0, 0]); quad(KIND.BAL, [[xg, G.gY - G.bh, zN], [xg, G.gY - G.bh, zF], [xg + s * 0.02, G.gY - G.bh, zF], [xg + s * 0.02, G.gY - G.bh, zN]], [0, -1, 0]); quad(KIND.SOFF, [[xg, G.gY, zN], [xg, G.gY, zF], [s, G.gY, zF], [s, G.gY, zN]], [0, -1, 0]); // the rail's back and top, the gallery's boards (seen only from above)
    long(KIND.CORN, xc, -G.hs, -G.hs + G.ch); flat(KIND.SOFF, xc, s, -G.hs + G.ch, 1);        // the cornice
    for (let c = G.B * 0.5; c < zF; c += G.B) { const z0 = Math.max(zN, c - G.pw), z1 = Math.min(zF, c + G.pw);
      quad(KIND.PIERF, [[xp, -G.hs, z0], [xp, -G.hs, z1], [xp, G.hf, z1], [xp, G.hf, z0]], [-s, 0, 0]);
      quad(KIND.PIERS, [[xp, -G.hs, z0], [s, -G.hs, z0], [s, G.hf, z0], [xp, G.hf, z0]], [0, 0, -1]); quad(KIND.PIERS, [[xp, -G.hs, z1], [s, -G.hs, z1], [s, G.hf, z1], [xp, G.hf, z1]], [0, 0, 1]); }
  }
  for (let k = 0; k < 96; k++) { const a = (Math.PI * k) / 96, b = (Math.PI * (k + 1)) / 96, m = (a + b) / 2, q = (t) => [Math.cos(t), -G.hs - Math.sin(t)]; quad(KIND.VAULT, [[...q(a), zN], [...q(b), zN], [...q(b), zF], [...q(a), zF]], [-Math.cos(m), Math.sin(m), 0]); }
  for (const [kind, a] of quads) { const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(a.p, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(a.n, 3)); HALL.add(mesh(geo, room(kind))); }
  // a box and a bar in the hall's units, inside group g0
  const bx = (g0, x0, x1, y0, y1, z0, z1, m) => { const ge = new THREE.BoxGeometry(Math.abs(x1 - x0) * S, Math.abs(y1 - y0) * S, Math.abs(z1 - z0) * S), me = mesh(ge, m); me.position.copy(V(...at((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2))); g0.add(me); return me; };
  const bar = (g0, a, b, w, m) => { const A = V(...at(...a)), D = V(...at(...b)).sub(A), me = mesh(new THREE.BoxGeometry(w * S, w * S, D.length()), m); me.position.copy(A).addScaledVector(D, 0.5); me.lookAt(me.position.clone().add(D)); g0.add(me); return me; };
  // wall lamps: a glowing ball on a brass stub
  for (const l of LAMPS) { const r = Math.min(2, Math.max(0.9, (0.022 * G.f) / l.Z)) * l.Z / G.f, me = mesh(new THREE.SphereGeometry(r * S, 12, 8), room(KIND.LAMP, 'lead'), l.k); me.position.copy(V(...at(l.X, l.Y, l.Z))); HALL.add(me); bx(HALL, l.X - r * 0.4, l.X + r * 0.4, l.Y + r, l.Y + r * 2.4, l.Z - r * 0.4, l.Z + r * 0.4, room(KIND.PLAIN, 'brass', 0.1)); }
  // the ladder on its brass rail
  const LAD = new THREE.Group(), lm = room(KIND.LADDER, 'ladder', 0.1), [xt, xb] = LADDER_X; scene.add(LAD);
  for (const z of [0, LADDER_W]) bar(LAD, [xt, LADDER_TOP, z], [xb, G.hf, z], 0.026, lm);
  for (let k = 1; k < 9; k++) { const p = k / 9, x = xt + (xb - xt) * p, y = LADDER_TOP + (G.hf - LADDER_TOP) * p; bar(LAD, [x, y, 0], [x, y, LADDER_W], 0.02, lm); }
  bar(HALL, [xt, LADDER_TOP, 0.6], [xt, LADDER_TOP, zF], 0.016, room(KIND.PLAIN, 'ladder', 0.05));
  // the book trolley at the far end
  const CART = new THREE.Group(), oak = room(KIND.CART, 'oak', 0.05), yb = G.hf - 0.06, yt = yb - 0.26, z0 = CART_Z, z1 = CART_Z + 0.14; scene.add(CART);
  bx(CART, -0.14, 0.14, yt + 0.1, yt + 0.13, z0, z1, oak); bx(CART, -0.14, 0.14, yb - 0.04, yb, z0, z1, oak); for (const x of [-0.14, 0.12]) bx(CART, x, x + 0.02, yt + 0.1, yb, z0, z1, oak);
  for (let k = 0; k < 9; k++) { const x = -0.115 + k * 0.026, m = room(KIND.CART, h01(k, 9) > 0.6 ? 'calf' : 'tan'); bx(CART, x, x + 0.024, yt + h01(k, 4) * 0.02, yt + 0.1, z0 + 0.01, z1 - 0.01, m); bx(CART, x, x + 0.024, yb - 0.12 + h01(k, 5) * 0.02, yb - 0.04, z0 + 0.01, z1 - 0.01, m); }
  for (const x of [-0.115, 0.115]) { const w = mesh(new THREE.CylinderGeometry(0.03 * S, 0.03 * S, 0.02 * S, 12), room(KIND.CART, 'pier')); w.rotation.x = Math.PI / 2; w.position.copy(V(...at(x, G.hf - 0.03, z0 + 0.01))); CART.add(w); }
  // T1, the hanging nameboard: a texel is one pixel of the game's picture at the board's distance, and the board starts on a whole one
  const z = 2.05, px = z / G.f, c0 = Math.round(G.vx - (G.f * 0.46) / z), c1 = Math.round(G.vx + (G.f * 0.5) / z), r0 = Math.round(G.vy - G.f / z), r1 = Math.round(G.vy - (G.f * 0.83) / z), bw = c1 - c0, bh = r1 - r0, X0 = (c0 - G.vx) * px, YT = (r0 - G.vy) * px;
  const gl = [...'LIBRARIES'].map((c) => GL5[c].split('|')), tw = gl.reduce((n, q) => n + q[0].length + 1, -1), data = new Uint8Array(bw * bh * 4); let ox = Math.floor((bw - tw) / 2); const oy = Math.floor((bh - 7) / 2);
  for (const q of gl) { q.forEach((row, y) => [...row].forEach((c, x) => { if (c === '#') data[((oy + y) * bw + ox + x) * 4] = 255; })); ox += q[0].length + 1; }
  const tt = new THREE.DataTexture(data, bw, bh, THREE.RGBAFormat); tt.needsUpdate = true;
  const face = mesh(new THREE.PlaneGeometry(bw * px * S, bh * px * S), room(KIND.TITLE, 'tboard', 0, { tTitle: { value: tt }, tSize: { value: new THREE.Vector2(bw, bh) } })); face.position.copy(V(...at(X0 + (bw * px) / 2, YT + (bh * px) / 2, z))); HALL.add(face);
  bx(HALL, X0 + 0.002, X0 + bw * px - 0.002, YT + 0.002, YT + bh * px - 0.002, z + 0.002, z + 0.03, room(KIND.PLAIN, 'tboard'));
  for (const x of [-0.36, 0.4]) bar(HALL, [x, -1 - Math.sqrt(1 - x * x), z], [x, YT, z], px * 1.02, room(KIND.PLAIN, 'tiron', 0.05));
  // the dust, when the room is drawn finer than the game (at the game's size it is the approved one, on the effects layer: fx below)
  const NM = 900, dg = new THREE.PlaneGeometry(1, 1), dm = new THREE.ShaderMaterial({ uniforms: { ...g, lift: { value: [0, 1, 2].map(() => new THREE.Vector3()) } }, vertexShader: 'attribute float aB; varying float vB; void main() { vB = aB; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }', fragmentShader: 'uniform vec3 lift[3]; varying float vB; void main() { gl_FragColor = vec4(vB > 1.5 ? lift[2] : vB > 0.5 ? lift[1] : lift[0], 1.0); }' });
  dm.userData.band = 0; dm.userData.onFlags = () => {}; dm.userData.idAs = new THREE.ShaderMaterial({ uniforms: { band: { value: 0 } }, vertexShader: 'void main() { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }', fragmentShader: 'void main() { discard; }' }); // a mote is no one's pixel
  const DUST = new THREE.InstancedMesh(dg, dm, NM), aB = new THREE.InstancedBufferAttribute(new Float32Array(NM), 1); dg.setAttribute('aB', aB); DUST.frustumCulled = false; scene.add(DUST);
  // the lights of what stands in the room: the high side light (with the shadows), the rose's warm glow down the hall, the room's bounce
  K.sun(scene, { toSun: [0.45 * G.sun, 1, 0.25], colour: 0xffe2b8, intensity: 2.0, centre: [0, 1.5, 9], size: 13, depth: 40, mapSize: 2048, bias: -0.0005, normalBias: 0.02 });
  const glow = new THREE.PointLight(0xffb060, 60, 40, 1.4); glow.position.copy(V(...at(0, L.winY(G), G.zE - 0.4))); scene.add(glow); scene.add(new THREE.HemisphereLight(0xffd8b0, 0x5a2010, 1.5));
  return (WLD = { scene, g, LAD, CART, DUST, aB, dm });
}
const h01 = (x, y) => K.hash2(x, y);
function dust(w, t) {
  if (K.building?.() && w.dusted) return; // nobody sees a picture that is only being built: any dust will do
  const air = K.inParts(dust, [t], () => L.airTo(t)), m = new THREE.Matrix4(), e = m.elements, { C, u, R: BR } = BEAM; let n = 0;
  for (let k = 0; k < 900; k++) {
    const X = air.mx[k], Y = air.my[k], Z = G.zE - 0.05 - air.mz[k] * Math.min(3.8, G.zE - 0.6), p = [X - C[0], Y - C[1], Z - C[2]], a = p[0] * u[0] + p[1] * u[1] + p[2] * u[2]; if (a <= 0) continue;
    const dr = Math.hypot(p[0] - a * u[0], p[1] - a * u[1], p[2] - a * u[2]) / BR; if (dr >= 1) continue;
    const sx = G.vx + (G.f * X) / Z, sy = G.vy + (G.f * Y) / Z; if (sx < 0 || sy < 0 || sx >= W || sy >= H || (sx > 124 && sx < 176)) continue; // the cursor's lane stays calm
    const q = 2, cx = (Math.floor(sx * q) + 0.5) / q, cy = (Math.floor(sy * q) + 0.5) / q, sz = 0.5 * Z / G.f * S; // on the picture's half pixels, so a mote never flickers between them
    const [x, y, z] = at((cx - G.vx) / G.f * Z, (cy - G.vy) / G.f * Z, Z); m.identity(); e[0] = e[5] = sz; e[12] = x; e[13] = y; e[14] = -z; w.DUST.setMatrixAt(n, m); w.aB.array[n++] = K.hash2(k, 77) > 0.8 && dr < 0.75 ? 2 : dr < 0.8 ? 1 : 0;
  }
  w.dusted = true; w.DUST.count = n; w.DUST.instanceMatrix.needsUpdate = true; w.aB.needsUpdate = true;
}
const lin3 = (h, k) => K.hx(h).map((v) => { v = v / 255 * k; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
function camFor(P) { const c = K.pinhole(new THREE.PerspectiveCamera(), { vx: G.vx, vy: G.vy, f: G.f, eye: EYE, near: 0.3, far: 60 }); if (P.look) { c.position.copy(V(...P.look.at)); c.lookAt(V(...P.look.to)); c.updateMatrixWorld(); } return c; } // look: the workshop's other views of the room
function paint(img, fl, P, t, mask) {
  const w = world(), { g } = w, ask = K.asked(), tx = rampTex(ask.depth), tt = fl.motion === false ? 0 : t, lz = ladderZ(tt), cx = cartX(tt), rich = fl.s2 && ask.style === 'rich';
  g.tRamp.value = tx.t; g.tMeta.value = tx.q; g.tex.value = fl.tex === false ? 0 : 1; g.lit.value = fl.light === false ? 0 : 1; g.s2.value = fl.s2 && !rich ? 1 : 0; g.richDim.value = rich ? ask.dim : 1; g.time.value = tt; g.resW.value = Math.round(W * ask.scale); g.cartX.value = cx; g.feet.value.set(LADDER_X[1], lz, lz + LADDER_W, CART_Z);
  w.LAD.position.copy(V(0, 0, lz * S)); w.CART.position.copy(V(cx * S, 0, 0));
  w.DUST.visible = fl.light !== false && fl.motion !== false && !window.SP_MASK_ONLY && ask.scale > 1; if (w.DUST.visible) { dust(w, t); const k = rich ? ask.dim : 1; (fl.s2 && !rich ? ['#aa5500', '#aa5500', '#ffaa55'] : ['#aa5500', '#ffaa55', '#ffffaa']).forEach((h, i) => w.dm.uniforms.lift.value[i].set(...lin3(h, k))); }
  const cam = camFor(P); if (window.SP_MODE === 'props' && P3.seats[VID]) P3.furnish(VID, w.scene, cam, tt, { K, PAL, R: { ...R, critter: CRIT[0] } });
  return K.frame(w.scene, cam, img, { fl, pal: PAL, mask, exact: true, spread: 0.05, grain: 0.02, edge: 0.45, crease: 0.16, ao: 0.35 });
}
SCENES[VID] = {
  name: 'The long room, furnished (three.js)', title: Y0.title + ' (three.js)', card: 'The approved long room (libraries/y) rebuilt as a 3D scene: the same hall, camera, light, beam, dust, ladder and hanging nameboard.', layer: 'libraries', mode: 'rgb4',
  ramps: RAMPS, s2: { default: 0.8 }, takes: Y0.takes, thumbs: [{ ...P0, eye: EYE, floors: [{ name: 'floor boards', sy: [150, 168], sx: [30, 296], n: 3 }] }], pick: 0, pickWhy: 'The approved shot.', landed: Y0.landed, titles: [Y0.titles[0]],
  render() { return { L: { amb: 0.2, key: { dir: [-0.5, -0.7, 0.45], i: 0.6 }, points: [], haze: { pos: 0.32, amt: 0 } }, notes: [], keepOut: [] }; },
  postSnap(img, fl, P, t, ex) { paint(img, fl, P, t, ex?.propMask); if (ex) ex.img = img; }, paint,
  fx(g, fl, P, t, ex) { // the approved dust, hidden by the walls and by whatever stands in the room
    if (window.SP_MASK_ONLY) return; if (!ZB) { ZB = new Float32Array(W * H); const h = {}; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) ZB[y * W + x] = L.cast(G, x + 0.5, y + 0.5, h).Z; }
    const m = K.lastPropMask(), Zb = m ? ZB.map((z, i) => (m[i] ? 0 : z)) : ZB; SCENES['libraries/a2'].fx(g, fl, P, t, { G, B: BEAM, Zb, img: ex.img });
  },
};
}
