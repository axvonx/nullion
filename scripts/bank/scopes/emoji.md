# Scope: Name an emoji
id: emoji · by: claude (draft: the owner may veto any line)

A Unicode emoji: a character or sequence in the Unicode emoji set that has a CLDR short name, from any Emoji version, old or recent. A player names it by pasting the glyph, by its CLDR short name, or by a common alias. Skin-tone and gender variants count as their base emoji. The answer is the emoji itself, not the software that renders, types or catalogues it.

## Sub-kinds
- faces and emotion: smileys, hearts and gesture faces (😂 face with tears of joy, 🫠 melting face, 💩 pile of poo, 💀 skull)
- people and gestures: hands, body parts and role figures (👍 thumbs up, 🙏 folded hands, 🫆 fingerprint, 🧑‍💻 technologist)
- animals and nature: animals, plants, weather (🐍 snake, 🪿 goose, 🫎 moose, 🌵 cactus, 🪾 leafless tree)
- food and drink: dishes, fruit, drinks (🍕 pizza, 🫛 pea pod, 🫚 ginger root, 🫜 root vegetable)
- places, travel and activities: vehicles, buildings, sports, events (🚀 rocket, 🏠 house, ⚽ soccer ball, 🎉 party popper)
- objects: tools, tech, clothing, instruments (💻 laptop, 🗿 moai, 🪏 shovel, 🪉 harp, 🛜 wireless)
- symbols: arrows, signs, zodiac, geometric shapes, ❤️ red heart, ✅ check mark button, ⚠️ warning
- flags: country, region and subdivision flags (🇫🇷 flag: France, 🇨🇶 flag: Sark, 🏴‍☠️ pirate flag)
- keycaps: 1️⃣ keycap 1, #️⃣ keycap number sign, 🔟 keycap 10

## In
- The glyph with or without the invisible variation selector U+FE0F (❤ and ❤️ are the same answer).
- The CLDR short name (face with tears of joy, thumbs up, moai, melting face), case-insensitive.
- A curated set of common aliases, case-insensitive: poop, crying laughing, skull crying, thumbs up. Aliases must point to exactly one emoji.
- Chat shortcodes from the GitHub gemoji set, which Slack and Discord also use (:joy:, :thumbsup:), as aliases for the listed emoji.
- A skin-tone variant (👍🏽) or gender variant, scored as its base emoji (👍).
- Flags and keycaps, each as its own emoji.
- A ZWJ sequence, accepted only as its listed base emoji (👩‍💻 scores as 🧑‍💻 technologist, 👨‍👩‍👧 as 👪 family). Each person, gender or tone combination is not a separate answer.

## Out
- Raw codepoints (U+1F600, 1F602): the answer is the emoji, not its number.
- Text emoticons and kaomoji (:), :D, ¯\_(ツ)_/¯). They belong to a separate emoticon category.
- Platform custom emotes and stickers (Discord, Twitch, Slack, Telegram, Apple Memoji, Bitmoji).
- Skin-tone and gender variants as separate answers.
- Non-emoji Unicode symbols without emoji status (≈, ★, ♠ text style, box-drawing characters).
- Emoji fonts, keyboards, pickers and catalogues (Noto Color Emoji, Emojipedia, the Unicode Emoji subcommittee): they are things around emoji, not emoji.
- Emoji proposals not yet encoded in a released Unicode version.

## Examples
- off-by-one: 😂, 👍, ❤️, 😀, 🔥
- npe: 💩, 💀, 🙏, 😭, 🗿
- leak: 🫠, 🥹, 🪿, 🫨, 🇫🇷
- race: 🫎, 🪼, 🪽, 🛜, 1️⃣
- heisenbug: 🫩, 🫆, 🪾, 🪉, 🇨🇶
