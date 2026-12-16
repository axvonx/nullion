"""Writes r8/spirits/card.json. Palettes are given per ROLE (the language's drafted colours, named as in
lang_spirits_r8.py), so every palette covers every colour the build reports; it fails if report.json has a colour
no role names.

    python3 blender/spirits_card.py
"""
import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(os.path.dirname(HERE), "r8", "spirits")

ROLES = {  # role -> drafted colour (lang_spirits_r8.py)
    "hole": "#08070b", "ember": "#ffb454", "inks": "#1d1924", "bell": "#3d3549", "scale": "#5b5066",
    "pale": "#e8e0cc", "twig": "#6b4a2f", "blade": "#c4c9d0",
    "nskin": "#e5cdb1", "shawl": "#7a5a9a", "bonnet": "#e49ab3", "bobble": "#f3c3d2", "yarn": "#ee9f3a",
    "yarn2": "#f4ad4c", "bun": "#f1ebe0", "needle": "#b9bdc5",
    "bark": "#a0a9a6", "shelf": "#3d4653", "cable": "#2a2f37", "screen": "#0c1411", "phos": "#8df0a6",
    "rivet": "#d0d5d6", "fungus": "#c98a4b", "tag": "#e6dcc0",
    "hide": "#efe7d5", "stalkc": "#e0d6c0", "spot": "#211b1f", "muzzle": "#eb9ca6", "horn": "#d8c9a4",
    "hoof": "#2b2427",
}

PALETTES = [
    {"id": "agaric", "name": "Fly agaric on the forest floor",
     "fit": "The language's first reference, sampled from the photo itself: the cap's reds, the warts' and stalk's "
            "chalky whites, the gill tan, the pine litter and moss. The cow becomes a fly agaric (red cap, white "
            "warts for spots), the reaper a rotting red-brown cap, NaN's shawl moss green.",
     "source": {"artist": "Tony Wills (photograph)", "title": "Fly Agaric mushroom 04 (Amanita muscaria)",
                "year": "2009", "url": "https://commons.wikimedia.org/wiki/File:Fly_Agaric_mushroom_04.jpg"},
     "roles": {"hole": "#130f0e", "ember": "#ce3925", "inks": "#26291e", "bell": "#6b2c22", "scale": "#a23631",
               "pale": "#dbcfd6", "twig": "#473526", "blade": "#ab9f9a", "nskin": "#d3ccc4", "shawl": "#5d6743",
               "bonnet": "#a23631", "bobble": "#dbcfd6", "yarn": "#ce3925", "yarn2": "#a23631", "bun": "#dbcfd6",
               "needle": "#ab9f9a", "bark": "#8a6e65", "shelf": "#635a40", "cable": "#26291e", "screen": "#130f0e",
               "phos": "#8bbd5c", "rivet": "#d3ccc4", "fungus": "#ce3925", "tag": "#d3ccc4", "hide": "#a23631", "stalkc": "#d3ccc4",
               "spot": "#dbcfd6", "muzzle": "#bca68e", "horn": "#bca68e", "hoof": "#26291e"}},
    {"id": "konpeito", "name": "Soot sprites and star candy",
     "fit": "Sampled from the language's soot-sprite still: the dark residents take the sprites' one soot value, the "
            "stalks the boiler-room browns and paper whites, and the only colour left is the konpeito: pink for "
            "the bonnet and muzzle, candy yellow for the glows and yarn, candy green for the bot's phosphor.",
     "source": {"artist": "Hayao Miyazaki / Studio Ghibli", "title": "Spirited Away (soot sprites, susuwatari)",
                "year": "2001", "url": "https://www.ghibli.jp/works/chihiro/"},
     "roles": {"hole": "#161616", "ember": "#ebd969", "inks": "#161616", "bell": "#252525", "scale": "#39302a",
               "pale": "#eee8da", "twig": "#533f30", "blade": "#bcb4a7", "nskin": "#ada486", "shawl": "#4c3b2f",
               "bonnet": "#f28991", "bobble": "#eee8da", "yarn": "#ebd969", "yarn2": "#ebd969", "bun": "#eee8da",
               "needle": "#bcb4a7", "bark": "#ada486", "shelf": "#39302a", "cable": "#161616", "screen": "#161616",
               "phos": "#82d992", "rivet": "#eee8da", "fungus": "#f28991", "tag": "#eee8da", "hide": "#eee8da", "stalkc": "#bcb4a7",
               "spot": "#161616", "muzzle": "#f28991", "horn": "#ada486", "hoof": "#252525"}},
    {"id": "blacklight", "name": "Hattifatteners under blacklight",
     "fit": "Sampled from the language's Hattifattener photo, where the legless columns glow electric blue in the "
            "dark: Jansson's hattifatteners are charged with electricity, which suits spirits that live in a "
            "machine. One hue, eight values; the glows and the cow's muzzle take the brightest.",
     "source": {"artist": "Tove Jansson (design); photo at Moomin World, Naantali", "title": "Hattifatteners",
                "year": "design 1940s; photo 2010",
                "url": "https://commons.wikimedia.org/wiki/File:Hattivatteja_Muumimaailmassa.jpg"},
     "roles": {"hole": "#010007", "ember": "#4090ff", "inks": "#010117", "bell": "#042479", "scale": "#073cad",
               "pale": "#4090ff", "twig": "#042479", "blade": "#3077f7", "nskin": "#145cd5", "shawl": "#073cad",
               "bonnet": "#1877e1", "bobble": "#3077f7", "yarn": "#3077f7", "yarn2": "#4090ff", "bun": "#4090ff",
               "needle": "#1877e1", "bark": "#0e4ec6", "shelf": "#042479", "cable": "#010117", "screen": "#010007",
               "phos": "#4090ff", "rivet": "#3077f7", "fungus": "#1877e1", "tag": "#3077f7", "hide": "#1877e1", "stalkc": "#145cd5",
               "spot": "#010117", "muzzle": "#3077f7", "horn": "#0e4ec6", "hoof": "#042479"}},
    {"id": "basimycetes", "name": "Haeckel's fungi plate",
     "fit": "Haeckel drew this language's fungi (plate 63: the shaggy inkcap that is the reaper, the veiled lady "
            "whose net is his veil) in black and white on a black ground. Sampled greys from the plate: the "
            "residents read by value alone, glows and the bun go to paper white.",
     "source": {"artist": "Ernst Haeckel", "title": "Kunstformen der Natur, plate 63: Basimycetes", "year": "1904",
                "url": "https://commons.wikimedia.org/wiki/File:Haeckel_Basimycetes.jpg"},
     "roles": {"hole": "#0b0b0b", "ember": "#fdfdfc", "inks": "#262626", "bell": "#444444", "scale": "#727272",
               "pale": "#ededed", "twig": "#444444", "blade": "#d4d4d4", "nskin": "#d4d4d4", "shawl": "#727272",
               "bonnet": "#a4a4a4", "bobble": "#ededed", "yarn": "#a4a4a4", "yarn2": "#a4a4a4", "bun": "#fdfdfc",
               "needle": "#d4d4d4", "bark": "#a4a4a4", "shelf": "#444444", "cable": "#262626", "screen": "#0b0b0b",
               "phos": "#fdfdfc", "rivet": "#ededed", "fungus": "#727272", "tag": "#ededed", "hide": "#ededed", "stalkc": "#d4d4d4",
               "spot": "#0b0b0b", "muzzle": "#a4a4a4", "horn": "#d4d4d4", "hoof": "#262626"}},
]

SHADING = [
    {"id": "kodama-painted", "name": "Kodama forest, painted",
     "why": "The kodama's own film: soft painted light with no outline, warm where the light falls and a cool moss "
            "green in shadow (never black), a little rim glow like light through the canopy on the kodama, and a "
            "paper grain under it. The residents read as creatures in a painted forest, not as models.",
     "source": {"artist": "Hayao Miyazaki / Studio Ghibli (backgrounds: Kazuo Oga and others)",
                "title": "Princess Mononoke (the kodama)", "year": "1997",
                "url": "https://www.ghibli.jp/works/mononoke/"},
     "bands": 0, "shadow": "#2f4a43", "light": "#fff0d4", "outline": None, "screen": "paper", "screen_scale": 3,
     "rim": 0.35, "spec": 0.05, "unlit": False, "background": "#1c2925"},
    {"id": "soot-cel", "name": "Soot-sprite cel",
     "why": "Two flat cel steps and a heavy dark keyline, the way the soot sprites are one value with a hard spiky "
            "outline: the caps, spirals and the few spikes on each edge hold their shape at game size. Warm "
            "boiler-room ground behind.",
     "source": {"artist": "Hayao Miyazaki / Studio Ghibli", "title": "Spirited Away (soot sprites)",
                "year": "2001", "url": "https://www.ghibli.jp/works/chihiro/"},
     "bands": 2, "shadow": "#1e1813", "light": "#fff4de", "outline": {"px": 3, "color": "#0d0b0a"},
     "screen": "none", "screen_scale": 4, "rim": 0.0, "spec": 0.0, "unlit": False, "background": "#3f3128"},
    {"id": "haeckel-litho", "name": "Haeckel lithograph",
     "why": "White forms modelled out of a black ground with fine engraved hatching and a strong back-light rim, "
            "as on the fungi plate: the inkcap's striations, the veil's net and the gills read as specimens. Pairs "
            "with the plate's palette but works with any.",
     "source": {"artist": "Ernst Haeckel (lithographer Adolf Giltsch)", "title":
                "Kunstformen der Natur, plate 63: Basimycetes", "year": "1904",
                "url": "https://commons.wikimedia.org/wiki/File:Haeckel_Basimycetes.jpg"},
     "bands": 0, "shadow": "#000000", "light": "#ffffff", "outline": {"px": 1, "color": "#000000"},
     "screen": "hatch", "screen_scale": 2, "rim": 0.6, "spec": 0.15, "unlit": False, "background": "#0b0b0b"},
]

MOTION = {
    "name": "Mushroom sway, kodama clicks",
    "why": "Fantasia's dancing mushrooms bow from a rooted stalk and their caps arrive late and settle: here every "
           "resident moves down a bone chain from its planted roots (no hops, no walking), the cap or bell lagging "
           "and overshooting. Heads turn like the kodama's in Princess Mononoke, in quick clicks while the body "
           "stays put. Each resident plays it in its own temper: the reaper holds still and strikes once, NaN "
           "fidgets and double-taps, the bot keeps a linear 120 bpm beat with no easing, the cow lags and then "
           "splits. Played on ones (smooth), since the sources are full animation.",
    "hold": 1,
    "source": {"artist": "Walt Disney Productions (mushrooms animated by Art Babbitt)",
               "title": "Fantasia, 'The Nutcracker Suite: Chinese Dance'", "year": "1940",
               "url": "https://en.wikipedia.org/wiki/Fantasia_(1940_film)"},
}

CHARACTERS = {
    "reaper": {"label": "The inkcap",
               "reads": "Patient and inevitable: a tall shaggy inkcap that digests itself from the rim, a lace veil "
                        "dripping ink behind him, one long diagonal of scythe; he holds still, moves once, and only "
                        "his cloth and curled tip keep moving.",
               "clips": {"idle": "Almost nothing: a slow breath, the curled tip hanging and swaying, the veil "
                                 "stirring in a draught.",
                         "signature": "Finishes it: a slow lift of the scythe, a held beat, one three-frame "
                                      "diagonal cut with the bell bowing into it, then stillness while the veil and "
                                      "the tip swing on, and a slow return.",
                         "react": "His head turns to you in one snap and stays there, the tip whipping, then turns "
                                  "back slowly."}},
    "nan": {"label": "The bonnet granny",
            "reads": "Warm, busy, slightly wrong: a lumpy pear in a tasselled knitted shawl under a tipped bonnet "
                     "with a spiral bun, knitting a swatch whose rows slip out of register; never still, the count "
                     "always stuttering.",
            "clips": {"idle": "Knitting: the needles go turn about with a stuttering double tap, a little head "
                              "tic, the swatch swinging.",
                      "signature": "Spreads: she leans in and reaches out to touch with a needle; then nothing adds "
                                   "up: her head rattles, the yarn ball unwinds a quarter turn, she tilts her head, "
                                   "puzzled, and goes back to knitting.",
                      "react": "A start: bonnet thrown back, needles up, the shawl and swatch flying; an "
                               "overshoot, then she fidgets back into place."}},
    "bot": {"label": "The shelf-cap terminal",
            "reads": "Tireless and proud: a square trunk of riveted bark panels, worn where its arms swing, a "
                     "screen with the kodama face lit on it, a square shelf cap with gills in strict rows; "
                     "everything on a grid except the fiddlehead antenna.",
            "clips": {"idle": "A metronome: the antenna ticks left-right at 120 bpm, one hand taps its side on "
                              "every beat.",
                      "signature": "The routine, twice, identically: the screen block turns, one arm stamps, it "
                                   "turns back; turns the other way, the other arm stamps; the lid clacks on each "
                                   "stamp.",
                      "react": "Proud: it lifts its cap to you like a hat on its back hinge, leans back, holds, "
                               "the antenna buzzing, and sets it back exactly."}},
    "cow": {"label": "The spotted dome",
            "reads": "Placid, heavy and unbothered: the widest cap of the cast is her spotted head, gills beneath, "
                     "the agaric's ragged white ring hanging at her collar, muzzle chewing; and inside her stalk waits a smaller copy with its spots in other places, "
                     "which only comes out when she is written to.",
            "clips": {"idle": "Chewing cud side to side; the cap drifts a beat behind the stalk; a slow tail "
                              "swish.",
                      "signature": "Copy-on-write: she stops mid-chew, a lag, then a copy slides out of her side "
                                   "like a double exposure while she leans away, settles, turns to look at her; "
                                   "both chew out of step; then it slides back in.",
                      "react": "Nothing, nothing, then a slow heavy turn toward you with the cap arriving late, a "
                               "tail flick, and for a moment a second outline slipping out of her side and "
                               "back."}},
}


def main():
    rep = json.load(open(os.path.join(OUT, "report.json")))
    colors = sorted({c for ch in rep.values() for c in ch["colors"]})
    by_hex = {}
    for role, hx in ROLES.items():
        if hx in by_hex:
            raise SystemExit(f"two roles share {hx}: {by_hex[hx]} and {role}")
        by_hex[hx] = role
    unknown = [c for c in colors if c not in by_hex]
    if unknown:
        raise SystemExit(f"report colours with no role: {unknown}")
    pals = [{"id": "original", "name": "Drafted colours", "map": {}}]
    for p in PALETTES:
        if set(p["roles"]) != set(ROLES):
            raise SystemExit(f"palette {p['id']}: roles differ: {set(ROLES) ^ set(p['roles'])}")
        pals.append({"id": p["id"], "name": p["name"], "fit": p["fit"], "source": p["source"],
                     "map": {c: p["roles"][by_hex[c]] for c in colors}})
    card = {"id": "spirits", "name": "Forest spirits",
            "line": "Woodland spirits grown, not built: a soft stalk bending out of planted roots under a cap wider "
                    "than the body, a three-hole kodama face, one nautilus spiral, fuzz on one edge only.",
            "palettes": pals, "shading": SHADING, "motion": MOTION, "characters": CHARACTERS}
    json.dump(card, open(os.path.join(OUT, "card.json"), "w"), indent=1, ensure_ascii=False)
    print("wrote", os.path.join(OUT, "card.json"))


if __name__ == "__main__":
    main()
