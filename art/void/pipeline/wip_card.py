"""Writes r8/wip/card.json: the wip language's palettes, shading, motion, characters, blend and lights.

Palettes are written by role (each drafted colour has one role; a palette gives each role a colour), so every
colour in report.json is mapped and colours that share a job stay together. Fails if report.json has a colour
without a role.  Run: python3 blender/wip_card.py
"""
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "r8", "wip")

ROLE = {
    "#050307": "void", "#14111a": "ink", "#241a30": "dark_sh", "#3a2c4a": "dark", "#7a4a2a": "wood",
    "#b9c0cc": "steel", "#efe6cc": "bone", "#f0a040": "lamp", "#ffb000": "amber", "#ffe25a": "yellow",
    "#fff2b8": "spark", "#5a3a80": "mid_deep", "#5f3f8a": "mid_sh", "#8a5fb8": "mid", "#9a6bd0": "mid_hi",
    "#a8327e": "yarn", "#d8e4f0": "glass", "#e8c4a8": "skin", "#f2f0ea": "hair", "#ff8fc8": "pink_glow",
    "#3a4150": "metal", "#7ee0a1": "screen", "#c9c2b0": "paper_sh", "#f0ebde": "paper", "#ff5f7a": "red",
    "#2a2530": "spot", "#2f4466": "indigo", "#3a3036": "leg", "#a8546a": "nostril", "#d2c7ae": "paper_sh",
    "#d6cbb0": "ghost", "#ef9aa3": "blush", "#f3dc9a": "ghost_glow", "#e8c6c0": "ghost_blush",
}

PALETTES = [
    {"id": "harper", "name": "Harper serigraph",
     "fit": "The screen print the surface comes from: Harper's few flat inks (cardinal red, corn orange, browns) on "
            "a pale paper. The dark lanterns print in brown and red-brown, NaN in cardinal red, the paper bodies stay "
            "the paper, and every lit core is corn orange, so the cast reads as one four-ink print.",
     "source": {"artist": "Charley Harper", "title": "Red and Fed", "year": "undated on the source page",
                "url": "https://en.wikipedia.org/wiki/File:Red-and-fed.jpg"},
     "roles": {"void": "#2a1a14", "ink": "#2a1a14", "dark_sh": "#4a2a1e", "dark": "#6e3a26", "wood": "#8a5a32",
               "steel": "#d8cdb4", "bone": "#f1e6cf", "lamp": "#f2a33a", "amber": "#f2a33a", "yellow": "#f6c75a",
               "spark": "#fbe3a2", "mid_deep": "#6e261a", "mid_sh": "#8f2f20", "mid": "#c8452e", "mid_hi": "#d9684a",
               "yarn": "#8f2f20", "glass": "#efe4cc", "skin": "#e8c69c", "hair": "#f1e6cf", "pink_glow": "#f2a33a",
               "metal": "#4a2a1e", "screen": "#f2a33a", "paper_sh": "#d9c7a4", "paper": "#f1e6cf", "red": "#c8452e",
               "spot": "#2a1a14", "indigo": "#6e3a26", "leg": "#2a1a14", "nostril": "#8f2f20", "ghost": "#d9c7a4",
               "blush": "#d9684a", "ghost_glow": "#f6c75a", "ghost_blush": "#e4a58a"}},
    {"id": "medusae", "name": "Haeckel medusae",
     "fit": "From the lantern language's jellyfish plate: deep teal bells and flesh-pink frills on white, the plate's "
            "orange for the cores. The lantern forms are medusae, so the cast becomes the plate's specimens printed "
            "in its few tints.",
     "source": {"artist": "Ernst Haeckel", "title": "Kunstformen der Natur, plate 8: Discomedusae", "year": "1904",
                "url": "https://commons.wikimedia.org/wiki/File:Haeckel_Discomedusae_8.jpg"},
     "roles": {"void": "#0e2631", "ink": "#0e2631", "dark_sh": "#22404c", "dark": "#4c717f", "wood": "#9d5e57",
               "steel": "#fdfdfc", "bone": "#fdfdfc", "lamp": "#f0aa42", "amber": "#f0aa42", "yellow": "#f6c76a",
               "spark": "#fff0c8", "mid_deep": "#0e2631", "mid_sh": "#7a4a48", "mid": "#9d5e57", "mid_hi": "#cf97a4",
               "yarn": "#900c15", "glass": "#fdfdfc", "skin": "#cf97a4", "hair": "#fdfdfc", "pink_glow": "#f0aa42",
               "metal": "#0e2631", "screen": "#f0aa42", "paper_sh": "#c9d3d4", "paper": "#fdfdfc", "red": "#900c15",
               "spot": "#0e2631", "indigo": "#4c717f", "leg": "#0e2631", "nostril": "#9d5e57", "ghost": "#c9d3d4",
               "blush": "#cf97a4", "ghost_glow": "#f6d79a", "ghost_blush": "#e2bcc4"}},
    {"id": "kodama", "name": "Kodama forest",
     "fit": "The forest spirits' film: the lanterns become moss and bark in a painted wood, the paper bodies the "
            "kodama's chalky white, and the lit cores the warm light that falls through the canopy. It is the "
            "aliveness half of the blend, as colour.",
     "source": {"artist": "Hayao Miyazaki / Studio Ghibli (backgrounds: Kazuo Oga and others)",
                "title": "Princess Mononoke (the kodama)", "year": "1997", "url": "https://www.ghibli.jp/works/mononoke/"},
     "roles": {"void": "#1a2420", "ink": "#1f2a24", "dark_sh": "#2f4a43", "dark": "#46614f", "wood": "#7a5a3a",
               "steel": "#c9cfc2", "bone": "#eef0e4", "lamp": "#f3c46a", "amber": "#f3c46a", "yellow": "#f7dd8a",
               "spark": "#fff6d0", "mid_deep": "#2f4a43", "mid_sh": "#4f6e4e", "mid": "#6f8f5a", "mid_hi": "#93ab72",
               "yarn": "#a7673f", "glass": "#e8efe6", "skin": "#e6d6bc", "hair": "#eef0e4", "pink_glow": "#f3c46a",
               "metal": "#2f3a33", "screen": "#bde3a0", "paper_sh": "#c9cdb8", "paper": "#eef0e4", "red": "#d0704a",
               "spot": "#1f2a24", "indigo": "#3e5a5c", "leg": "#2f3a33", "nostril": "#a7673f", "ghost": "#cfd6c4",
               "blush": "#d9a88a", "ghost_glow": "#f1e2a8", "ghost_blush": "#e2cdb8"}},
    {"id": "cave", "name": "Lanterns at dusk (dim cave)",
     "fit": "For the dim sets these creatures are about to stand in. Sargent painted paper lanterns being lit in "
            "failing light: every body drops to a low blue-green dusk value, paper to a dim grey-lilac, and only the "
            "cores keep their warm brightness, so in a dark cave the light carries the read and the forms sit in "
            "the gloom.",
     "source": {"artist": "John Singer Sargent", "title": "Carnation, Lily, Lily, Rose (Tate)", "year": "1885-86",
                "url": "https://commons.wikimedia.org/wiki/File:John_Singer_Sargent_-_Carnation,_Lily,_Lily,_Rose_-_Google_Art_Project.jpg"},
     "roles": {"void": "#0a100f", "ink": "#121918", "dark_sh": "#18242a", "dark": "#25373c", "wood": "#5a3c32",
               "steel": "#8a8794", "bone": "#a9a0a8", "lamp": "#f0a35e", "amber": "#f2a650", "yellow": "#f7c873",
               "spark": "#ffe7b4", "mid_deep": "#1f3440", "mid_sh": "#34485a", "mid": "#4d5f73", "mid_hi": "#66788a",
               "yarn": "#7a4a52", "glass": "#a9a8b6", "skin": "#9f8a84", "hair": "#b4aab4", "pink_glow": "#f09a7a",
               "metal": "#1c292b", "screen": "#9fe0b0", "paper_sh": "#6e6c78", "paper": "#8e8a98", "red": "#e2705a",
               "spot": "#121918", "indigo": "#1f3440", "leg": "#1c292b", "nostril": "#6b4a4a", "ghost": "#6e6c78",
               "blush": "#9c7270", "ghost_glow": "#d9b98a", "ghost_blush": "#8a7272"}},
]

SHADING = [
    {"id": "serigraph-lamp", "name": "Screen print, lamplit",
     "why": "The default: two cel steps like two printed tones, no outline (edges are ink meeting ink), a fine ink "
            "grain over the printed halftones, and a soft back rim as if the paper bodies were lit from inside. The "
            "inks stay flat and the cores glow.",
     "source": {"artist": "Charley Harper", "title": "Red and Fed", "year": "undated on the source page",
                "url": "https://en.wikipedia.org/wiki/File:Red-and-fed.jpg"},
     "bands": 2, "shadow": "#4a3a4e", "light": "#fff2dc", "outline": None, "screen": "grain", "screen_scale": 2,
     "rim": 0.3, "spec": 0.0, "unlit": False, "background": "#ece3cf"},
    {"id": "cave-lantern", "name": "Lanterns in a dark cave",
     "why": "For dim sets: almost no fill, shadows sink to blue-black, a strong warm rim where the cores' light wraps "
            "the paper, three steps so the forms still read, and a coarse halftone in the shadows like a print "
            "under low light. The declared lights do the rest.",
     "source": {"artist": "John Singer Sargent", "title": "Carnation, Lily, Lily, Rose (Tate)", "year": "1885-86",
                "url": "https://commons.wikimedia.org/wiki/File:John_Singer_Sargent_-_Carnation,_Lily,_Lily,_Rose_-_Google_Art_Project.jpg"},
     "bands": 3, "shadow": "#0b0d16", "light": "#ffd9a6", "outline": {"px": 1, "color": "#05060a"},
     "screen": "halftone", "screen_scale": 4, "rim": 0.5, "spec": 0.05, "unlit": False, "background": "#11131b"},
    {"id": "kodama-painted", "name": "Painted forest",
     "why": "The spirits' half: smooth painted light, never black in shadow (a cool moss), a little canopy rim and a "
            "paper grain, so the creatures read as alive in a painted world rather than as prints.",
     "source": {"artist": "Hayao Miyazaki / Studio Ghibli (backgrounds: Kazuo Oga and others)",
                "title": "Princess Mononoke (the kodama)", "year": "1997", "url": "https://www.ghibli.jp/works/mononoke/"},
     "bands": 0, "shadow": "#2f4a43", "light": "#fff1d2", "outline": None, "screen": "paper", "screen_scale": 5,
     "rim": 0.2, "spec": 0.0, "unlit": False, "background": "#cdd6bf"},
]

MOTION = {
    "name": "Pulse, cut and breathe", "hold": 1,
    "why": "Three sources, one per layer. The body keeps the lantern's deep-sea pulse and glide (one move from the "
           "joints, then a long settle), from Painlevé's jellyfish. The signatures take the cloak language's acting: "
           "a clear anticipation, one fast action and a held pose while the cloth (capes, skirts, aprons, saddle "
           "cloth) keeps moving after the body stops, as Reiniger's cut-outs do; it stays smooth (on ones), because "
           "stepping fights the cloth and the light. Over both, the spirits' aliveness: breathing, feelers and yarn "
           "ends that curl and uncurl a few frames out of step, pods and flaps that open and close, lights that "
           "pulse, like Fantasia's mushrooms whose caps arrive late. The bot keeps its metronome (linear keys, equal "
           "steps) as its card asks.",
    "source": {"artist": "Jean Painlevé", "title": "Comment naissent les méduses (How Some Jellyfish Are Born)",
               "year": "1960", "url": "https://en.wikipedia.org/wiki/Jean_Painlev%C3%A9"},
    "also": [{"artist": "Lotte Reiniger", "title": "The Adventures of Prince Achmed", "year": "1926",
              "url": "https://commons.wikimedia.org/wiki/File:Lotte_Reiniger_Prinz_Achmed_004.jpg"},
             {"artist": "Walt Disney Productions (mushrooms animated by Art Babbitt)",
              "title": "Fantasia, 'The Nutcracker Suite: Chinese Dance'", "year": "1940",
              "url": "https://en.wikipedia.org/wiki/Fantasia_(1940_film)"}],
}

CHARACTERS = {
    "reaper": {
        "label": "The lantern-hooded reaper",
        "reads": "Patient and exact: a ribbed paper shade worn as a hood with one band lit from inside, two eyes in "
                 "the dark, a long cape trailing off a collar band, and the scythe an anglerfish rod whose lure sits "
                 "in a pod that opens.",
        "thumb": 8, "thumb_why": "The lantern hood keeps the lantern read; the long one-sided cape gives the one hard "
                                 "diagonal and the flow the cloak language brings, without the dark-mask silhouette.",
        "clips": {"idle": "Perfectly still at the core; a breath, the feelers curl and uncurl out of step, the pod "
                          "breathes open and shut, the lure drifts.",
                  "signature": "Holds; winds up, scythe raised back, while a spark climbs the shaft and the blade into "
                               "the lure; the pod opens; one fast cut; a long hold while cape, skirt and feelers keep "
                               "moving; the slow return.",
                  "react": "The eyes sink into the hollow and the pod snaps shut (the light goes in); the hood snaps "
                           "round to look; the feelers recoil; then slowly the eyes come back and the pod reopens."},
        "lights": [{"node": "wip-reaper_lure_glow", "color": "#ffb347", "intensity": 1.0, "radius": 1.1,
                    "pulse": {"hz": 0.35, "depth": 0.3}},
                   {"node": "wip-reaper_eyes_glow", "color": "#ffe27a", "intensity": 0.45, "radius": 0.6,
                    "pulse": {"hz": 0.2, "depth": 0.25}}],
    },
    "nan": {
        "label": "The knitted chochin",
        "reads": "Warm, busy and slightly wrong: a lumpy lantern of printed knit whose rows slip out of register, "
                 "needles through her like spines, an apron-length swatch, a lit window in her belly under a flap, "
                 "yarn ends curling off her bun.",
        "thumb": 7, "thumb_why": "The apron-length swatch gives her the most cloth that acts with her hands, and the "
                                 "yarn-ball core at her side plus a window in her body gives two lights that talk to "
                                 "each other.",
        "clips": {"idle": "Never at rest: needles click on uneven beats, the head tics, the flap breathes open and "
                          "shut out of step with her, the yarn ends curl and catch.",
                  "signature": "She spreads: faster double clicks, a spark runs up the yarn from the ball into her "
                               "hands, she flings her arms wide, the flap swings fully open and the light shows; a "
                               "stutter, then back to it.",
                  "react": "A flinch: the flap slams shut and the curls recoil, the needles jab, the head shakes off "
                           "the stutter, and the flap creeps open again, crooked."},
        "lights": [{"node": "wip-nan_yarn_glow", "color": "#ff9ccf", "intensity": 0.8, "radius": 0.9,
                    "pulse": {"hz": 0.7, "depth": 0.2}},
                   {"node": "wip-nan_lantern_glow", "color": "#ffb45a", "intensity": 0.6, "radius": 0.7,
                    "pulse": {"hz": 1.3, "depth": 0.15}}],
    },
    "bot": {
        "label": "The andon",
        "reads": "Tireless and literal: a square paper andon on four feet, three tiers of panes printed with a "
                 "kumiko grid, the top front pane its green face; the raised right arm is the one exception to the "
                 "grid.",
        "thumb": 2, "thumb_why": "A square andon is a lantern that is already a grid of repeated modules, which is "
                                 "the bot's card; the lit pane is its face.",
        "clips": {"idle": "A metronome: the box rocks on its feet on an exact beat, the raised hand ticks with it.",
                  "signature": "The same task three times, exactly: raise, tap the screen, back; on each tap a tick "
                               "of light steps up the corner post one tier and the tip nods.",
                  "react": "It halts: the awning slams down over the face (the light goes out), one snapped frame "
                           "back, arms locked; then it re-centres and the awning rises in three equal steps."},
        "lights": [{"node": "wip-bot_frame_glow", "color": "#8ff0b0", "intensity": 0.7, "radius": 0.9,
                    "pulse": {"hz": 0.5, "depth": 0.1}},
                   {"node": "wip-bot_tip_glow", "color": "#ff5f7a", "intensity": 0.6, "radius": 0.6,
                    "pulse": {"hz": 1.0, "depth": 0.6}}],
    },
    "cow": {
        "label": "The chochin cow",
        "reads": "Placid and heavy: a long ribbed paper drum on wire legs, spots printed in a second ink, a bulb "
                 "glowing under her belly, an indigo saddle cloth; a faint second drum sits a hair behind her, the "
                 "copy, with a bulb of its own.",
        "thumb": 6, "thumb_why": "A chochin on its side is a lantern that is already a cow's long low mass, the "
                                 "bulb under the belly is the core, and the copy can carry the second light.",
        "clips": {"idle": "Placid: a slow chew, the tail swinging long, a breath in the drum, the bulb swaying under "
                          "her like a lamp on a cord; the droopy ear flicks once.",
                  "signature": "Nothing happens; then a slow lag, and the copy slides out of her with its own bulb, a "
                               "double exposure and two lights; she looks round at it, unbothered; it slides back.",
                  "react": "A beat of nothing; the bulb draws up into her (the light goes in); a slow look at you, "
                           "the droopy ear lifts, a hoof stamps, the tail flicks; the bulb lets itself down again."},
        "lights": [{"node": "wip-cow_bulb_glow", "color": "#ffe08a", "intensity": 0.9, "radius": 1.0,
                    "pulse": {"hz": 0.15, "depth": 0.25}},
                   {"node": "wip-cow_copy_glow", "color": "#f3dc9a", "intensity": 0.45, "radius": 0.8,
                    "pulse": {"hz": 0.15, "depth": 0.25}}],
    },
}

BLEND = {
    "lantern": "The silhouettes and forms: the four round-8 lantern designs re-drawn (the reaper's ribbed shade hood "
               "and anglerfish scythe, NaN's lumpy chochin with needles and yarn-ball core, the bot now a square "
               "andon, the cow now a chochin on its side), rib bands, one lit core each, and its pulse-and-glide.",
    "planes": "The surface: every part is one flat ink, a shadow plate prints the side turned from the key (cut "
              "off-register), tone is printed as 45-degree halftone dots, ink skips let the paper show, keylines "
              "(knit, kumiko, saddle stripes) sit a few millimetres off register; almost no relief. Not its "
              "faceted silhouettes.",
    "cloak": "The flow and acting: a long cape and a torn skirt on the reaper, an apron-length swatch and a scarf on "
             "NaN, a saddle cloth on the cow, paper tape on the bot, all hung from rigid bands, knots or poles; "
             "signatures with anticipation, one fast action and a hold while the cloth follows through. Not its "
             "dark mass and mask, not its stepping.",
    "spirits": "The aliveness: breathing, feelers and yarn ends that curl and uncurl out of step, the reaper's pod "
               "and NaN's flap that open and close, lights that pulse like something living. Not its mushroom caps.",
}


def main():
    rep = json.load(open(os.path.join(OUT, "report.json")))
    colors = sorted({c for ch in rep.values() for c in ch["colors"]})
    miss = [c for c in colors if c not in ROLE]
    if miss:
        raise SystemExit(f"wip_card: colours with no role: {miss}")
    pals = [{"id": "original", "name": "Drafted colours", "map": {}}]
    for p in PALETTES:
        roles = p["roles"]
        need = {ROLE[c] for c in colors} - set(roles)
        if need:
            raise SystemExit(f"wip_card: palette {p['id']} has no colour for roles {sorted(need)}")
        pals.append({"id": p["id"], "name": p["name"], "fit": p["fit"], "source": p["source"],
                     "map": {c: roles[ROLE[c]] for c in colors}})
    card = {"id": "wip", "name": "WIP blend",
            "line": "Lantern creatures printed like a screen print: turned paper and glass lanterns with rib bands "
                    "and lit cores, in a few flat off-register inks and halftones, with cloth that follows the "
                    "acting, parts that breathe, curl and open, and light that pulses, travels and dims.",
            "blend": BLEND, "palettes": pals, "shading": SHADING, "motion": MOTION, "characters": CHARACTERS}
    json.dump(card, open(os.path.join(OUT, "card.json"), "w"), indent=1, ensure_ascii=False)
    print("card", os.path.join(OUT, "card.json"), len(colors), "colours")


if __name__ == "__main__":
    main()
