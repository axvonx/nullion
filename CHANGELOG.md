# Changelog

The game's version lives in `package.json` (read by `src/version.ts`). Semver, `0.x`; the pre-release tag is the
stage. The answer bank has its own derived version (the date of the last commit touching `bank/`), so bank content
gets no lines here from 0.5.0 on; earlier releases list it. The rules are in CLAUDE.md's Version section: each
Unreleased line ends with its bump, `(minor)` or `(patch)`, and `npm run bump` cuts the release. This is the dev log:
player-facing release notes, when they exist, live in `writing/`.

## Unreleased

## 0.52.0-alpha — 2026-12-31

- Name a tech company founder or CEO: a real first name and surname is no longer corrected into another founder's name (Ken Thompson scored as Ben Thompson); a misspelt name still is. Checking a guess against a long list is many times faster. (minor)

## 0.51.1-alpha — 2026-12-29

- Rarities have the Card Catalog's colors everywhere: the words over a find in the world and Settings' "Open catalog for" keys had others (Legendary was orange, now teal). (patch)
- The sounds of critters, props and the ways down are AAC instead of FLAC: a little over half the download, with the same timing. (patch)

## 0.51.0-alpha — 2026-12-28

- Settings: "Open catalog for" chooses the rarities that open the Card Catalog when found, any number of them. Legendary, Mythic and Error by default; before, every new find opened it. (minor)
- Endless: a finished run's card no longer says "Unwind the next stack at midnight.": the next run can start at once. (patch)

## 0.50.2-alpha — 2026-12-28

- World: a dive on a Heisenbug shows as many pictures as any other dive as deep: its tint is drawn into the world's own small picture, no longer over every point of the screen in every frame. It looks the same. (patch)

## 0.50.1-alpha — 2026-12-28

- World: while the next 3D rooms are made, the game freezes far less: their work for the graphics chip goes a little at a time, instead of all at once in front of the game's own pictures. Rooms further on stand a little later; one that a dive waits for is made as fast as ever. (patch)
- World: on slow devices a fall shows about one and a half to two times as many pictures: it is held back by the graphics chip alone, no longer by a rule from when the rooms were drawn on the game's own thread. (patch)

## 0.50.0-alpha — 2026-12-28

- Card Catalog: the other 285 critters and props have new, shorter names and new words too, so all 620 in the 3D rooms do. (minor)

## 0.49.0-alpha — 2026-12-28

- Card Catalog: 335 critters and props have new, shorter names (the billboard with eyes is Advert-eyes) and new words. A page says what else a thing was called, has the real term in its corner, links out to a page on the real thing, and says what it takes after, from folklore, books or nature. (minor)
- Card Catalog: the search finds a thing by its old name and its real term too, and by a name typed without its signs. (patch)
- Card Catalog: pages no longer have the layer's name, the man tag, the second line of description, Behavior or Lives in; See also calls things by their names. (patch)
- Card Catalog: the old flat drawings are gone. A page for each critter and prop of the 3D rooms, 620 of them; the pages no room held (such as the old Cipher Sentinel) are taken out, and are kept in a save that had them without being shown or counted. (minor)
- The old flat world is gone: its critters, props, set pieces, hums and event-day banner, which only True Endless (debug builds) still showed. The daily and Endless look and sound as before; the game's own file is smaller. (minor)
- True Endless is gone: the debug build's two flat layers past Endless, the Slab Spa and the Kthread Kabin, with their navigator. (minor)

## 0.48.6-alpha — 2026-12-28

- End screen: the little house keeps to its roof and its rock, with the card's title right under it, and comes down whole when you scroll up past the top; reading on folds it again. (patch)
- The house: on a phone the little house hangs whole over the big one; its roof was hidden behind the panel. (patch)

## 0.48.5-alpha — 2026-12-28

- Card Catalog: a drawer that will not open shakes far more gently, and comes out less far; the flat cabinet's empty places too. (patch)

## 0.48.4-alpha — 2026-12-28

- Loading screen: the room that draws itself lies exactly where the finished room then stands, on every screen. On phones and upright tablets it was stretched to the screen, and in wide windows the rooms that lean to their name (Userspace, Drivers, Firmware) sat to one side; turning or resizing the page while it loads keeps it in place too. (patch)

## 0.48.3-alpha — 2026-12-28

- Dive screen: the names on the rope lie on the result's own dither instead of black boxes, the rarer tiers are no longer listed below, and under Bit Flip the rope inverts with the screen. The count under the stack says "stack frames" again, small and grey, without its tab. On a phone a new layer no longer explains itself after Unwind further; tap its badge for that. (patch)

## 0.48.2-alpha — 2026-12-28

- Card Catalog: a search result for something not found says only "Not found yet" and its layer; the hints are neither shown nor searched. (patch)
- Card Catalog: layers have no numbers any more, on tabs, the wheel, labels, pages or in search; a page shows its rarity's share as a percentage after the word. (patch)
- Card Catalog: the wheel of layers sits in a housing, with a scalloped ring for the finger, and no longer shows its hidden parts while it turns; its cards turn with their names. (patch)

## 0.48.1-alpha — 2026-12-28

- Card Catalog: a drawer that will not open no longer hands out a slip of paper. It gives a little, catches, shakes and slams shut, with the sounds of it; the flat cabinet's empty places do the same. (patch)
- Card Catalog: a drawer that stands out at the edge of the wall no longer shows the side of its hole over the drawer beside it, nor hides the tabs of the one below. (patch)

## 0.48.0-alpha — 2026-12-28

- World: when a day or an Endless run is over, a little house hangs from the round panel. Press it to step out into the whole house, every room you came through, and go back into any of them. (minor)
- World: on Endless's last screen, scrolling down brings the top bar in, with the house, and the card has the title and the layers reached like every Endless card. The lowest room of that house is "Goodbye, world!" itself. (minor)

## 0.47.0-alpha — 2026-12-28

- Field Manual: it is a 3D card catalog now. Every creature has a drawer in each layer it lives in, which you pull out and which unfolds into its page; a dial files the wall by layer, name, rarity or date, a switch turns it round, a latch leaves what is found or new, and a drum runs through it. Without WebGL the flat cabinet stays. (minor)
- Field Manual: on a phone the card catalog has three plain buttons, Go to, Sort and Show, in place of the dial, latch, switch and drum. (patch)
- Field Manual: it is called the Card Catalog now, and its button is a catalog drawer instead of a book. (patch)
- World: the hooded courier's coat is the colour of its layer: magenta in System call entry, green in Virtual file system, blue in Block layer. (patch)

## 0.46.0-alpha — 2026-12-28

- Dive screen: menu, Field Manual, help and settings share one plate at the top left. The stack stands alone at the right on phones too, names and all, with a picture of the room you are in, and grows as you fall. After an answer a rope hangs from the day's scores through the rarities it beat, down to its own, with the rarer ones listed below; the reveal no longer lists the layers reached. (minor)

## 0.45.0-alpha — 2026-12-28

- Answers: a kernel option typed with CONFIG_ in front, or a Java class with its package (java.lang.String), counts as that answer. (minor)
- Answers: a guess under 7 letters is no longer corrected into a Race condition or deeper; the game says "Check your spelling" instead, so random short typing can't land on a rare answer. (minor)
- World: on a dive the camera takes about 0.7 s to go down each room it comes into, softly, instead of 0.2 to 0.35 s, which looked like a jump. A dive through four rooms takes about 1.5 s longer; where there are only still pictures nothing changes. (patch)
- World: in Endless, critters that come in threes (Band gap, Microarchitecture, Microcode) are pointed at one by one: the empty space between them no longer counts, and the marks go round the one you point at. (patch)

## 0.44.0-alpha — 2026-12-28

- World: on most days a critter plays a tune, the squeezebox in Application or the barrel organ in Userspace: Daisy Bell or Idle loop, whichever the day brings, and the other one in Endless. It holds back while you type, and a dive leaves it behind overhead. (minor)
- Sound: on a phone the first touch starts the sound wherever it lands. (patch)
- World: the marks round the Bounce frog no longer cover the room in gray, and pointing beside it no longer counts as pointing at it: a part a critter has put away is left out of its size. (patch)

## 0.43.0-alpha — 2026-12-27

- Answers: a pasted emoji and a chat shortcode typed with its colons (:joy:) now count for "Name an emoji"; until now every pasted emoji was rejected. (minor)
- World: the camera no longer jumps to the level view and back when the page changes size, in a room or on a way down. (patch)
- World: in a 3D room that is ready only after you have landed in it, the camera goes down to its low, upward view in half a second instead of jumping there. (patch)

## 0.42.4-alpha — 2026-12-27

- Sound: the sound engine is built while the game loads, so the first touch no longer makes it stutter. (patch)

## 0.42.3-alpha — 2026-12-27

- World: whatever stands still in a room is drawn in one go, so falls take less work and look smoother on slow devices; the critters drawn as flat pictures no longer make the game wait for the graphics chip. (patch)
- World: the 3D rooms are built and drawn beside the game instead of in it, so the game no longer stutters while the next rooms are made, and they are ready sooner. (patch)

## 0.42.2-alpha — 2026-12-26

- World: falling into Libraries no longer halts part of the way: its dust caught up in one picture on all the time since the room was built, nearly half a second on a slow phone after a minute, and the same on coming back to the page. It now goes on from where it was last drawn. (patch)

## 0.42.1-alpha — 2026-12-26

- World: the rooms ahead are built in small steps, so the first question stutters far less on slow devices while they are made: on a slow phone the longest halt went from a third of a second to about a tenth. (patch)
- World: a long dive waits up to 14 seconds, instead of 8, for a 3D room that isn't built yet, so slow phones fall past fewer layers. (patch)
- Field Manual: a lifted creature that is dear to draw (the golem, the leshy) no longer takes the game down to 20 frames a second, and turns smoothly; its still picture is there at once, before the model is built; and one that never moves asks for no work. (patch)
- Field Manual: opened during a dive, it no longer says that the layer you are in is sealed; the wheel stays in your hand when a drawer gets a dot or is unsealed; a photo landing in the book no longer closes the finder; a held Enter or Escape does one thing only; a swipe on a picture that isn't alive goes to the next card, and a card scrolls only just into view. (patch)
- The finder stays away over Endless's finale and the loading screen. (patch)
- Field Manual: on a phone on its side the letters down a drawer no longer lie over each other, and the finder's list has lost a stray shadow on computers. (patch)
- A notice never covers Start or loses its Dismiss, however long it is: the one about Field Manual pages that no longer exist names three and counts the rest. (patch)
- World and Field Manual: the golem and the leshy are drawn three to four times as fast and look the same, so the game keeps its frames on days when one of them is in the room. (patch)
- Field Manual: if one creature's 3D drawing fails, the game carries on with its flat picture instead of showing the error page. (patch)

## 0.42.0-alpha — 2026-12-26

- Sound: critters and props are heard in every room of the daily and Endless but Ring −2: 387 new recordings, each with its mark. (minor)
- Sound: several critters and props can be heard at once, up to three, under a shared volume cap. (minor)
- Sound: a critter or prop that was just heard rests before it is heard again, longer each time. (minor)
- Sound: the last 14 ways down of Endless have recordings of their own, so every way down has one. (minor)
- World: Runtime loses the big wooden hopper at its top left; the windows and the whole pile of ladders are in view. (patch)
- World: the sound mark of something that hangs high in the picture, or on a rod that runs out of it, stays in view; in Virtual devices and Microarchitecture the marks stand where the sound is. (patch)
- Sound: a critter or prop that is heard late in its act no longer keeps the rest of its room silent until then. (patch)

## 0.41.0-alpha — 2026-12-26

- Endless: a new last screen. The rooms of the stack come out of the Landauer hole as rings, with “Goodbye, world!” painted on its turning disc; scroll down for the run, its answers lying in the rooms they were given in. The wall of replays, the bouncing props and the grey true endless button are gone. (minor)
- Endless: the shared result of a run that reached the bottom says “The end of endless: all 33 layers”. (patch)

## 0.40.1-alpha — 2026-12-26

- Endless: a run that reaches the bottom ends there. Re-enter endless starts a new run instead of dropping you back at the black hole, and the run counts: its depth can be your best, and it joins the log of finished runs. (patch)

## 0.40.0-alpha — 2026-12-26

- Drivers: now and then the Audio Driver sets up its stage and plays. Its track comes up from below as you dive toward the room, from the stage while you stand there, and goes away overhead. (minor)

## 0.39.1-alpha — 2026-12-26

- World, on phones: a long dive plays the way down into every layer there too. It waits, in the layer it has reached, for a 3D room that isn't built yet, up to 8 seconds, instead of falling past it. (patch)
- World, on phones: rooms whose graphics the browser takes away (after another app was open, or with too many of them) are built again, instead of still pictures until the page is loaded again. (patch)
- World: a machine is no longer given still pictures for a week because its ways down, not its rooms, are slow to draw. (patch)

## 0.39.0-alpha — 2026-12-26

- World: a dive through several layers plays the way down into every one of them, each at its own length and with its own sound, instead of only the last; the landing, the reveal and the intro's fall wait for it. Rarer answers fall for longer: up to 10 s in the daily and 25 s in Endless. (minor)
- World, on computers: every room the next answer could pass is built ahead, and on phones and tablets one more than before within the same memory. (patch)
- Endless: a way down no longer plays slower than it was made because the answer pushed many frames. (patch)

## 0.38.1-alpha — 2026-12-26

- World: sinking through a layer drops the camera toward the floor and tilts it up so the name sign stays in view alongside the floor, while the cursor descends through the middle of the screen with it. (patch)

## 0.38.0-alpha — 2026-12-25

- The Field Manual is drawers now: one for each layer of Daily and Endless together, a wheel to choose, and creatures you can turn. (minor)
- A finder for the Field Manual: / or Ctrl/⌘ + K. (minor)
- Title, on short phones: the whole Field Manual button can be pressed; the wordmark's empty margin lay over the middle of it. (patch)

## 0.37.0-alpha — 2026-12-25

- Endless starts in a fraction of the time, a saved run too: it loads the questions it needs and fetches the next while you play. (minor)
- The loading screen shows on every way into Endless: a saved run (drawing the room it stands in) and Restart run got a white page or nothing. (patch)

## 0.36.0-alpha — 2026-12-25

- Loading: a load of more than about a second shows the first room drawing itself, from blueprint to clay to colour to light, while the name comes down letter by letter with the time left under it; Skip loading brings the title at once and the room finishes behind it. Entering Endless gets it too. (minor)
- Endless: its answers are put in order in short steps, so the page no longer freezes for about a second on the way in. (patch)

## 0.35.0-alpha — 2026-12-25

- Application: its critters and props can be heard, and whoever sounds lets a small solid note, spark or burst out into the room. (minor)

## 0.34.5-alpha — 2026-12-25

- World, on phones: sixteen of Endless's own rooms get the daily's longer lens, a flatter picture; their ways down draw back into it as they land. (patch)

## 0.34.4-alpha — 2026-12-25

- World, on phones: the daily's ten rooms are seen through a longer lens from further back, a flatter picture; a way down draws back into it as it lands. (patch)

## 0.34.3-alpha — 2026-12-25

- World, on phones: while the camera falls, shadows and the critters drawn as flat pictures stand still, so the fall is smoother. (patch)
- Intro: the rooms are built while it waits for a key or the button, no longer while its film runs, so it plays smoothly. (patch)
- World, on phones: two rooms ahead stand instead of one, so more falls end in their own way down. (patch)
- World: a machine that was given still pictures for a week tries the rooms again as soon as the game has a new version. (patch)

## 0.34.2-alpha — 2026-12-25

- World: the next rooms are built only once the reveal has opened, and in shorter steps, so the landing no longer stutters. (patch)
- World: the glow round some critters is worked out in far fewer steps, to the same picture; falls past Runtime no longer drop to 8 pictures a second on slower phones. (patch)

## 0.34.1-alpha — 2026-12-25

- Endless: the world no longer stops for half a second while the room of Extended page tables is built, nor for a third of a second for the Landauer limit's: their long sums are done a little at a time. (patch)

## 0.34.0-alpha — 2026-12-25

- Endless: ten ways down have sounds of their own, each ending on C: into the browser, the application, Bytecode, the JIT compiler, the dynamic linker, the system call entry, the virtual file system, the block layer, the scheduler and microcode. (minor)

## 0.33.1-alpha — 2026-12-25

- A way down no longer stands still for a quarter of a second as it begins, the first time each day it is taken. (patch)
- Logic gates, seen from above: Memory leak fills the floor, Null pointer exception opens wells, Works on my machine and Race condition tip things over in the picture, and Heisenbug is a scanner's bar of light. (patch)
- Memory leak no longer stops the game for a moment as Enter is pressed, nor Race condition as the way down begins: what they show is worked out a little at a time. (patch)

## 0.33.0-alpha — 2026-12-25

- Endless is open again, in 3D: 33 rooms, a way down of its own into each, all seven rarities acted out in each, and its end plays at the last room's black hole. (minor)
- The Field Manual's second volume takes in the Endless rooms: pages and plates for every critter and prop in them (their words are an agent's, for now); it lists what the rooms hold and whatever you have already logged. (minor)
- Phones and tablets: every room fills the whole screen; the lower quarter was blank during falls and reveals in all but the first. (patch)
- Phones and tablets: a keyboard that shortens the page no longer ends the game with "not an upright picture", and tablets and foldables get the living rooms instead of misplaced stills. (patch)
- PCI Express: a stray white block under the walkway is gone. (patch)

## 0.32.0-alpha — 2026-12-25

- Every room of the daily acts out all seven rarities with its own props (it was Memory leak and Bit Flip, in Kernel only), and what they did to the room stays 1.75 s after the reveal closes, when there is time to look at it. (minor)
- The nine ways down between the daily's rooms have sounds of their own, made from real recordings to fit what is on screen: a cable car, a book the size of a stair, hidden gears, lock springs, splitting ice and the rest. They replace the plunge and landing sounds there, and Settings links to the recordings' makers. (minor)

## 0.31.0-alpha — 2026-12-25

- Finished days and Endless runs keep each round's prompt, answer and rejected guesses, so achievements and old end cards can look back at them; days already played keep only their tiers. (minor)

## 0.30.1-alpha — 2026-12-25

- The ways down between the daily's rooms take as long as they were made to again (2 to 4.4 s), so their detail and sound have room. (patch)

## 0.30.0-alpha — 2026-12-25

- The nine ways down between the daily's rooms have more texture and detail: furnished floors, a real clockwork, clear ice, a shaft with level numbers. (patch)
- The reveal waits for the room: a dive's cursor, camera, landing sound and reveal share one clock, and the long ways down are about a third to a half shorter. (patch)
- Closing the reveal no longer flashes a square of the shaft you just left. (patch)
- The world is drawn in finer pixels on most laptop and desktop screens; phones are unchanged. (patch)
- Memory leak, Race condition and Heisenbug copy and shake the 3D rooms' own props again, instead of random squares of the picture. (patch)
- The rooms' colours, glow and outlines are worked out by the graphics chip instead of the page, so they take a fraction of the time they did (all rooms but Ring −2). (patch)
- The rooms' shadows are kept between pictures and drawn again only when something that casts one has moved. (patch)
- In Kernel, Memory leak stacks real copies of every prop and critter until the reveal closes, and Bit Flip turns the whole room upside down. (minor)
- Pointing at things, logging them and hints happen inside the 3D rooms: a rainbow sheen on what is new, brackets, shutter, a beam in the rarity's colour, a photo card, a shake of the head. (minor)
- Fewer props and critters stand behind the answer box, and the Userspace and Drivers signs are whole on 16:10 screens. (patch)
- Falls and reactions no longer stop and start: the next rooms are built only while nothing is moving, and what a way down needs is drawn once beforehand. (patch)

## 0.29.0-alpha — 2026-12-25

- The Field Manual takes in the 3D rooms: 279 new pages (their words are an agent's, for now), pages for every prop that stands in a room, plates of everything as the rooms show it, and three more rarities: epic, legendary and error. The Daily volume lists what the rooms hold and whatever you have already logged. (minor)
- The intro waits for the player's first key or tap, with a blinking caret, so it is never silent. (patch)
- The intro's brackets clear the Ready button's slices and line up exactly with the cursor's own; Skip reads over the world. (patch)
- The intro's line of code is just `strlen("nullion")`: less to read in the time, and one line on phones too. (patch)
- A page left over from before an update reloads itself when a file it needs is gone, instead of stopping on "Failed to fetch dynamically imported module". (patch)
- The daily is a 3D world: ten rooms drawn in game pixels, one per layer, with new props and critters, its own framing on upright phones, and falls that take you down from one room into the next. Machines that can't draw it get still pictures of the same rooms. (minor)
- Endless is closed while its layers are rebuilt in 3D: Enter and Resume open a "not finished" sign with some of the cast, and saved runs are kept. (minor)

## 0.28.0-alpha — 2026-12-24

- New players get a 20-second intro before their first game: they type the name, it turns out to be a line of C that prints 7, and the lights come up on the real game for one rare answer's dive. Ready starts the day's first prompt; Skip (Esc) goes to the title. It plays once per browser, and as one still page under reduced motion. (minor)

## 0.27.1-alpha — 2026-12-21

- The Landauer black hole's disk now turns the same way as the bodies orbiting it in the finale, so its brighter side is the side coming toward you (it turned backwards and counter to them). (patch)

## 0.27.0-alpha — 2026-12-21

- A category can let players drop leading words (`lead:` line in its bank file): "Name a Windows version" now takes "Vista", "95", "3.5" and "NT 4.0" without "Windows" (owner playtest: "3.5" was rejected). A prompt's trailing bracket of examples is no longer read as its noun. (minor)

## 0.26.3-alpha — 2026-12-20

- The Kernel no longer crashes when its semaphore prop is drawn at a negative clock (`?depth=18&seed=7` failed with "v4 colour must be #rrggbb"); a test now draws every prop animation at negative and large times. (patch)

## 0.26.2-alpha — 2026-12-19

- Sounds no longer click now and then at their very start: one-shot voices begin silent instead of at full level for a sample. (patch)
- Clocks keep time: the desk clock's, event loop's and watchdog's hands step once a second instead of sweeping, and Ring −3's Management Engine beats once a second instead of every two. (patch)

## 0.26.1-alpha — 2026-12-17

- Firmware's beeper, the Kernel's interrupt bell and the Libraries' stamp move once every 2 s, slower than the world-sound limit, ready for their own sounds. (patch)

## 0.26.0-alpha — 2026-12-16

- An Endless run remembers being jumped into the Nulland Void (in its save and the run log), for the door that is in the debug build for now. (minor)

## 0.25.0-alpha — 2026-12-16

- Endless pacing: below the rings each answer pulls harder, up to about ×35 frames at the bottom (against ×5), a heart comes back every 300 frames (was 1,000), and the prompts from the rings down are a little easier (minor)

## 0.24.0-alpha — 2026-12-14

- Endless keeps the same 25 s per prompt at every depth instead of tightening to 16 s near the bottom (minor)
- The reveal's answer name is a web search link, like the end card's answer sheet: plain until hovered, then a dotted underline and a help cursor (minor)
- The reveal's answer, quip and Reached list can be selected and copied (patch)

## 0.23.0-alpha — 2026-12-14

- Field Manual: three volumes on a shelf (I Daily, II Endless with every Endless-only page and lettered chapters, III blank until the Nulland Void); each page lives in one volume with its own habitat strip and an I · II · III mark that jumps between them, Volume II's rarity reads "% of runs", the book opens at the chapter of the layer you're at, and a Shelf bookmark zooms out (minor)

## 0.22.0-alpha — 2026-12-14

- The prompt's scope as one row: up to four ✓/✗ chips (or the subtitle until a category's chips ship) and a sources badge with a globe, also atop the end card's answer sheets; the book opens the full scope on a tap only, two misses no longer open a hint, the Answer sources setting is gone, pixel icons on the alert and an Enter keycap in the entry box, and higher-contrast scope text on the gui and bios forms (minor)
- Phones: the tier gauge beside the stack hugs its icons at the right edge instead of stretching to the stack-frames line (patch)

## 0.21.0-alpha — 2026-12-14

- Matching: an answer's name minus any trailing part of the prompt's noun counts ("Lua virtual machine", "Parrot VM"), and a one- or two-letter short form counts when it is a name minus the prompt's noun ("P" for P extension, "LU"), except common two-letter words and single letters outside letter-named categories (GitHub #5) (minor)

## 0.20.0-alpha — 2026-12-14

- Each prompt shows its scope in one dim line under it from the start (`bank/subtitles.json`, the 157 subtitles ticked on `REVIEW-subtitles.md`), instead of only in the hint after two misses (GitHub #6) (minor)
- End card panel loses its stacked slice; stowed, the panel goes and only the show key is left (patch)

- End card: the Field Manual bar becomes the HUD's book with its unread badge, the logged count beside it and photos of the five latest logged pages under it; tier names in the answer sheet's headings and tooltip and the player menu's rarest line get their icons (minor)

## 0.19.2-alpha — 2026-12-14

- End card holds still (no bob, lag or shake); its tier tally shows each tier's icon and loses its heading; the Field Manual bar drops its book icon; hide is a flat key; the countdown moves under a larger backtrace heading (patch)

## 0.19.1-alpha — 2026-12-09

- **Phones: the tier list no longer covers the reveal:** under the right-hand stack it is a column of icons, like the stack itself, so the tier name and frame count stay clear. (patch)

## 0.19.0-alpha — 2026-12-09

- **How to play, in the game's own look:** the tutorial drops its cyan skin and glows for the debugger chrome every other panel wears. The spotlight is the cursor's corner brackets jumping from target to target in steps, each beat is numbered like a backtrace frame (#2 / 7), the world dims in a pixel dither, and lines type in. The dive now goes as deep as the game would take your answer (5 frames is Runtime, not Kernel), with the next layer down shown greyed out. (minor)
- **How to play fixes:** the layer tooltip no longer covers the stack on phones, the skip key drops "(Esc)" where there is no keyboard, the last step no longer offers two buttons that do the same thing, and the mini end card shows your answer without a hover. (patch)

## 0.18.0-alpha — 2026-12-08

- **Rarity in the stack:** the reveal's 7 tiny pips are gone. When an answer is accepted, a tier gauge opens under the right-hand layer stack (each tier's icon and name, top to bottom), a cursor-cornered box follows the dive down it in step with the cursor, and the answer's tier lights as the reveal pops; on Unwind it closes as the new layers fly in.
- **Words in another order are a correction:** "prime fibonacci" now offers Fibonacci primes, when the words are one answer's and no other's; and a plural answer of two or more words accepts its singular ("Wieferich prime"), which the known-name check had been rejecting.

## 0.17.0-alpha — 2026-12-07

- **A real name is never "corrected" into another answer:** a guess that is itself a known name (any bank answer, or a Wikipedia computing title) near one of the prompt's answers is rejected instead of corrected, so "StreamOS" no longer scores as SteamOS or "Memcached" as MemcacheDB; and the four-letter swap no longer moves digits ("4040" is not the 4004) (GitHub #10).
- **Typo corrections are logged:** the missed-guesses log (Settings → Missed guesses) now also keeps each guess that was corrected, as "scored as <answer>", so a wrong correction can be reported.

## 0.16.0-alpha — 2026-12-07

- **Typos no longer turn one acronym into another:** in a name of two or more words, the short words (4 characters or fewer) take at most one typo between them and a capitalised acronym only a swap of two letters, so "RPS algorithm" no longer scores as the expanding polytope algorithm ("EPA algorithm") (GitHub #10).

## 0.15.0-alpha — 2026-12-07

- **Typos no longer cross to another model:** a typo correction never joins names whose digits differ or that differ by two or more characters on one end, so "Macintosh SE" no longer scores as the Macintosh 128K and "Amiga 600" no longer as the Amiga 500 (GitHub #7).

## 0.14.1-alpha — 2026-12-07

- **Smooth binder motion:** the Field Manual binder opens, turns pages and riffles smoothly instead of in four stepped poses, which read as dropped frames on its full-resolution pages.
- **Reveal notes only for picks:** an answer's own reveal line from the bank now shows only when it lands as Bit Flip or Works on my machine; any other tier gets the usual quip, so a note left behind after a tier change no longer shows.

## 0.14.0-alpha — 2026-12-07

- **The menu:** a ≡ key at the left of the top bar, or Esc, opens a menu during play. The clock keeps running: a timed round shows its time left, big. Daily offers Resume, the Field Manual and Settings (Restart stays grayed: one stack a day). An Endless run can be restarted, aborted to its end card (ABORTED instead of KERNEL PANIC) or left for today's stack; each asks for a second press. An aborted run is kept in the run log marked aborted (`a: true`, a save-format addition), unless nothing was answered, which leaves no record.

- **Endless starts reliably:** its few hundred answer-bank files now load a couple dozen at a time and retry a failed fetch, so a hiccup from the host no longer ends the switch with "Failed to fetch dynamically imported module". A load that still fails says which file and that a reload picks up a newer version. Answer sources are bundled into the page instead of fetched one by one.

## 0.13.0-alpha — 2026-12-06

- **Shorter names match:** an answer can be typed without "method", "test", "rule", "problem" or "engine" on the end, like it already could without "algorithm" or the prompt's own noun ("rosenbrock" is the Rosenbrock method, shown corrected; Enter takes it). A category can add its own such nouns in its bank file (`strip:`).

- **The reveal has foley:** the tier name's effect makes small sounds as it plays out: Off-by-one's letters tick into
  their cells, Works on my machine dings a checkmark arpeggio and sags, SIGSEGV stamps, the leak's drops plip, the race
  ticks out of step, Heisenbug's ghosts hum faintly, and Bit Flip's comet whooshes and strikes. Silent under reduced
  motion.
- **Endless follows the stack:** prompts are no longer drawn evenly from the whole bank. Each stretch of the descent asks mostly its own topic (everyday computing at the surface, languages and tools through the runtime, OS internals through the kernel, hardware and security below the drivers; the others still mixed in) and the prompts get harder with depth: nothing above entry level 3 before the kernel. Below the drivers it asks hardware and security, with computing history and people (pioneers, vintage machines, consoles) as a topic of their own.
- **Hints no longer give away deep answers:** the hint after two misses drops any example that would score above Null pointer exception ("Name an emulator" used to name UAE, a Heisenbug).

## 0.12.0-alpha — 2026-12-06

- **Settled tier names idle:** once a reveal's name finishes acting out its bug, it keeps a light loop of it instead of freezing: Works on my machine's sheen sweeps across now and then under a soft glow (it used to stop mid-word, which read as an artifact), Null pointer flips one more letter to 0 and back, Bit Flip's inverted letter hops, the leak's drops stretch, Race condition's copies twitch, Heisenbug's ghosts drift, Off-by-one's last letter wobbles. Reduced motion keeps the still pose, with the sheen off the text.
- **Every sound effect is in C major** (home note C5 on every layer): the countdown, round open, reject, tier
  reactions, dives and landings all play real notes of one key now. Bit Flip and Works on my machine keep their
  climb, now from C4 to G5.
- **You can see where world sounds come from:** a little glyph pops out of a critter when it calls or leaves, out
  of a machine part when it clicks, and out of a setpiece when something happens in it, sound on or off. With
  reduced motion it is a still blink instead. Critter calls are now tuned to C major pentatonic.
- **Six layers' small machine sounds finally play:** Application, Runtime, Libraries, Firmware, Ring −1 and Ring −3
  had them but never triggered them. Now a speck of their dust glints every few seconds and makes its sound.
- **No more drone under every layer:** layers are quiet between their world sounds. Instead things can hum: the
  Kernel's furnace hums while it is on screen, breathing with its fire, louder the nearer it is to the middle.
- **Arriving in a new layer plays its arrival:** when you unwind back to the world after reaching a new layer, a
  short flourish of that layer's own sounds, falling and spreading out, with little glyphs fanning out from the
  cursor. World sounds now ring out with a short echo and reverb.

## 0.11.0-alpha — 2026-12-06

- **Endless layer names are plain:** one noun phrase each, no `&` or `/` (Kernel Entry & VFS Gate → System call
  entry, VMX Root Core → Hypervisor, Photolithography & Lattice → Silicon lattice, and 19 more), in the stack and the
  Field Manual.
- **Endless's kernel follows one read() down:** Kernel Core is now five layers (Virtual file system, Memory
  management, Block layer, Scheduler, then Interrupts), each with its own setpiece, props, bed and crossing, and a
  Microcode layer sits between the MINIX 3 microkernel and Microarchitecture. Some setpieces now make a sound when
  something happens in them.

## 0.10.0-alpha — 2026-12-05

- **Dailies spread topics out:** two prompts from one topic (Linux kernel internals, cryptographic primitives…) on
  the same day or back to back are now rare (about one day in nine, was about two a day); `bank/clusters.md` holds
  the topics.

## 0.9.0-alpha — 2026-12-05

- **Hiding the tab while the game first loads** no longer fails (it now shows the crash page since 0.8.3).
- **How to play says when it can't load** its answers (usually the network) and tries again next time; it used to
  do nothing, and kept failing until a reload.
- **Two tabs across midnight:** a tab still playing yesterday no longer deletes today's save from another tab.
- **Unreadable saved data is reported:** settings (sound, motion, autocorrect) and other saved data that can't be read
  are reset with a notice; settings used to reset silently.
- **The Field Manual opens at its title page once** after this update (where it remembers the last page changed).
- **Saves survive bank updates:** renaming, re-tiering or dropping an answer no longer wipes today's game, and
  approving a category no longer ends an Endless run in progress. Played answers keep the frames they scored.
  (Save format v2; older saves still load.)
- **The finale is crisp on big screens:** its foreground sprites were stretched (×1.33 at 1440p, ×2 at 4K).

## 0.8.3-alpha — 2026-12-05

- **The day's prompts play in their scheduled order:** an easy opener first, then broad to deep. The game had been
  reshuffling the seven it was given. A day in progress when this lands can't be resumed (its saved order no longer
  matches) and starts over.
- **Reduced motion is the player's again:** Motion choices from the debug build (same site) no longer override the
  player's setting or the system's reduced-motion preference in the real game.
- **A crash shows on the page:** an error during play used to freeze the game silently; now it replaces the page
  with the error, like a failure at startup.
- **Endless sounds use Endless's layers:** the low-time tick, rejected guess, suggestion and unwind sounds had taken
  the Daily layer's tone at the same depth.

## 0.8.2-alpha — 2026-12-04

- **Works on my machine's name shows again** on its reveal: it had been placed off the top of the screen.
- **Reveal polish:** on a desktop a long tier name shrinks a little to stay on one line (phones still wrap); Memory
  leak's cursor smear fades out as the reveal comes up, keeping the middle clear; the rarity icon beside the pips
  is the 16 px cut (it no longer animates there).
- **Bit Flip's reveal is one panel:** over its inverted screen the name and details sit on one dark backing (they
  were two, with a white strip through the cursor); the flipped cursor shows through it. The reveal's dark area no
  longer grows when the hide button appears.
- **End card on reload:** reloading a finished day (or run) shows its end card in place, without the fly-in,
  settle or end-of-day sound; those play only when you reach the end.

## 0.8.1-alpha — 2026-12-04

- **Reveal effects pass behind the cursor:** the cursor's bracket is cut out of the tier reveal, so Memory leak's
  drops and puddle, Null pointer's falling letters and thrown chips go behind the cursor instead of across it.
- **Reveal fixes:** a long tier name wraps only between words (Null pointer's "EXCEP / TION"); the dark core
  behind the reveal now stretches to cover the Reached badges and the hide button; Bit Flip flies in from just
  up-left, inside the dark core, so it stays readable on bright layers.
- **Title glitches keep clear:** the sky's mini "nullion" ghosts, falling pixels and hex tags stay off the cursor
  and the start card.

## 0.8.0-alpha — 2026-12-04

- **Rare long stall fixed:** a frame could freeze for 300 ms or more now and then, mostly on submitting, crossing a
  layer or the reveal opening; the world's sprites are now kept in ordinary memory so reading the frame never waits
  on the graphics process.

- **Rarity icons act out their bug:** the cursor-pose tier icons are replaced everywhere by icons that play their
  bug (an index one past the end, a smug desktop, a list walking into 0 and SIGSEGV, dripping RAM, a cursor
  splitting in two, an empty magnifying glass, a 1 striking memory cells), with hand-drawn 16 px cuts for the top
  bar and tapes, and an hourglass running out for timeouts. They play on hover, and once on the reveal.

- **The reveal's tier name acts out its bug too,** for all seven tiers (only Heisenbug and Bit Flip moved before),
  then settles into a still pose that keeps a trace of it. Reduced motion shows the still pose.

- **Endless keeps a run log:** every finished run adds a compact record (depth, answers per tier, misses, hearts,
  when) under `nullion.endless.runs`, so achievements and a profile can count runs later. Nothing shows it yet. A
  save-format addition.

- **Saves ask to be kept:** finishing a day asks the browser not to clear the game's storage when the site sits
  idle (`navigator.storage.persist()`).

## 0.7.0-alpha — 2026-12-03

- **Dailies draw on the whole bank, curated:** every day has one everyday-computing prompt, an easy opener and at
  most two specialist prompts, and runs broad to deep; themed days ask their categories (women in computing on Grace
  Hopper's birthday, timekeeping bugs at New Year); a category rests about three weeks and days no longer come back
  as a set (the schedule had been cycling 46 of 202 approved categories every week).

## 0.6.0-alpha — 2026-12-03

- **Setpieces, more Endless layers join their families:** Bytecode and JIT stand in Runtime's heap cavern (truss
  columns and crane rail; the crane holds JIT's crucible); Kernel entry and Arch & interrupt stand in the Kernel's
  machine room (steam manifolds and cogs; a cog now winds the syscall gate, and Arch & interrupt turns magenta beside
  the Kernel's red); the Dynamic linker is the reading room's card catalogue, in green and olive; Lithography is an EUV
  scanner, its wafer stage scanning under the beam.
- **Setpieces, Endless layers join their families:** VMM is the hypervisor as puppeteer in Ring −1's hall of
  mirrors, its eye in the control bar and rack guests swinging on the strings; EPT is Ring −1's mirror laid flat, the
  host page table the guest table's dim reflection; SMRAM is Ring −2's stopped time, a longcase clock chained shut in
  a strongroom of deposit boxes, in a new sepia palette (it was the same grey as Ring −2).
- **Setpieces, Endless leftovers:** VMM is a warm sodium-yellow phosphor and EPT a teal one, so Endless no longer
  runs four greens in a row; Internet's routing arcs are cables sagging between poles; Browser, Linker,
  Arch & interrupt, PCIe / DMA, EPT and CMOS each keep at most one slow motion and drop their brightest tones (CMOS's
  metal layers are thinner and sparser).
- **Setpieces, Endless diagrams become machines:** AST & Bytecode is a punched-tape reader; JIT's crucible is a
  vessel pouring into ingot moulds; the MINIX userspace chip holds a real little city; the MINIX microkernel is a
  pneumatic-tube exchange; Microarchitecture is an assembly line; RTL is a breadboard of logic chips; Bandgap is a
  scanning tunnelling microscope. Each has at most one slow motion and no brightest tone.
- **Setpieces, Daily redraws:** Ring −1's two guest windows (with skylines that read as bar charts) are now two
  mirrored server racks, and only the hypervisor's eye moves; Runtime's heap cavern has a catwalk of memory blocks
  with freed gaps and a bigger compactor, and only the crane moves; Application's wallpaper keeps its drifting
  clouds (no balloon or lake glints) and sits on a monitor's bezel, so the desktop's props have a frame to stand on.
- **Setpieces, Daily tuning:** the Kernel's gears and pipes sit back (no bright yellow gear, no rising sparks or
  pressure bubble); the Drivers board drops its white and its spinning fans and blinking LEDs, keeping the data
  pulses; Userspace keeps only its monorail train (no blimp, searchlight or blinking beacon); Ring −1 is now a
  blue-white phosphor instead of Firmware's green.
- **Sound: the game is in C.** Every layer's room tone is retuned to a descending C minor (Application C4 down to
  Ring −3 C1, Endless holding C1 down to the Landauer limit, True Endless in C major). Beds now breathe (a slow swell
  and a chorus twin) and thin out after 75 s on one layer, and the Endless layers that were silent have one.
- Field Manual: the recoloured copies of a prop that Endless layers borrow now count as sightings on the prop's page
  (102 new habitats across 40 pages), so they can be caught and show on the page's appearance strip.

## 0.5.2-alpha — 2026-12-02

- Reveal lines rewritten: more lines per tier, Works on my machine joked about as the predictable clever pick, no
  claims about how many players chose an answer; the walkthrough uses the same lines as play.
- Daily notices a deep run: three Memory leak or deeper answers in a row now get the deep-run lines.
- **Smooth scrolling:** dives no longer stutter; the world slides by fractions of a pixel while moving and still comes to rest on a whole pixel.

## 0.5.1-alpha — 2026-12-02

- The answer bank has its own version (the date of its last change), shown next to the game's in Settings and on
  the end card, and stamped into missed-answer reports.
- How to play's tier guide: each tier's name has a one-line description as its tooltip.

- **Answer sheet search:** each end-card row's drop-down has a search box over all of the prompt's answers (aliases too) and a column of tier tabs, shallowest at the top and Bit Flip at the bottom; hover or tap a tab to see its name.

## 0.5.0-alpha — 2026-12-01

- **New Endless finale:** at Ring −3's Landauer limit the idle black hole wakes, the cursor, the layer's entities, the HUD cards and the whole RHS stack swirl into orbit and are swallowed one frame at a time, then everything bursts back out on a C major bloom; with its own score (a cascade of descending runs into a choir).

## 0.4.0-alpha — 2026-11-30

- **203 approved answer categories** (from 45): web browsers, video game consoles, top-level domains, emulators,
  famous outages and software failures, computing pioneers, Windows versions and about 150 more, each built from
  sources, precision-checked, and given an obvious-answer list so the common answers are never rejected.
- **Works on my machine is the clever pick, or nothing:** a joke pick (TempleOS, bogosort) or an insider pick
  (rerere, Lynx) typed to seem smart; most categories have none, and no person is ever one.
- **Canonical answers:** only an answer's name as written submits at once (case aside); any other accepted spelling,
  alias or typo is shown corrected and waits for Enter.
- **Answer sheet:** each answer opens a web search (engine chosen in Settings) instead of a page link, and each
  category credits its sources; the prompt's book shows hint and answer sources above the entry box.
- **Event days:** Cyber Monday is the pilot (sky banner, burning servers, a 503).
- **How to play** is an interactive walkthrough; reveal quips react to your answers.
- **Endless:** hearts are RAM sticks, and the end of Endless has a finale, the Landauer Limit singularity.
- Your typed answer survives a reload, and time running out submits it; Enter defaults to Unwind further on the
  reveal; the frame counter sits under the layer stack and flies into the end card's headline.
- Sound is fully silent while the tab is hidden or unfocused.
- Phones: smoother at 120 Hz, and fixes for the keyboard closing on autocorrect.
- Fixes: click sounds on the Field Manual binder's buttons, the binder's focus trap, a double timeout, Endless
  hiding Unwind further across a form boundary.

## 0.3.0-alpha — 2026-11-27

- **Endless is released:** offered under Share result on a finished day's end card (never before the daily). A
  glitching green button, a white-out from it, a teleport to the top with `nullion` / `ENDLESS`, then a run on 3
  hearts (a timeout costs one; a Bit Flip and every 1,000 frames give one back). Frames scale along a smooth curve
  (a good player reaches the kernel in about 5 minutes and the rings in about 15). Runs save and resume, each with
  its own prompts and world; a personal best; the history bar shows the last 14 answers; the end card re-enters or
  goes back to today; the share is a tally per tier.
- **Big screens:** the world scales by height too, and the UI zooms with the page above 1080p.
- **Field Manual pills:** unseen props flash "???" in their layer's colours, a first sighting takes a snapshot, seen
  props show their name in gray, and repeat clicks say "Already seen" (with a cooldown).
- **Missed guesses** are kept on your device; Settings can copy them for reporting.
- Info notices fade by themselves; the debug build and the tests play the real answer bank.
- Content: graphics-api and design-pattern fixed and drafted; 13 missing databases in the Inbox.

## 0.2.0-alpha — 2026-11-27

- 45 approved answer categories (11 new: serialization formats, historical ciphers, compilers, complexity classes,
  network protocols, databases, DNS record types, game engines, Linux device nodes, text editors, Unix daemons).
- Matching: `*` is part of a name (A\*, MIP\*, Pro\*C), like `+` and `#`.
- Phones: the console, rail and Field Manual stay above the on-screen keyboard; the Field Manual shows a whole entry
  as one scrolling page and turns by swipe; the reveal's reached layers are icons, matching the right-hand spine;
  the end card's stack is tighter, with pointers on both sides of the layer reached, and larger tap targets.
- Fixes: Field Manual in landscape, Win95 form contrast, Enter on the reveal, notices kept on screen, sound waits
  for the first tap.

## 0.1.0-alpha — 2026-11-27

The first numbered build: the whole daily loop works, content is thin.

- Daily game: 7 prompts, tiers, reveal and reactions, end-of-day backtrace with an answer sheet whose answers link to
  checked reference pages (4,168 links).
- 34 approved answer categories (repeat about every 5 days).
- Answer matching: articles, plurals and the prompt's own noun are the same answer; four-letter swaps; confident
  one-typo corrections no longer ask.
- The world: 31 layers (29 Daily + Endless, 2 True Endless, debug only), 588 prop types under docs/art-style.md, critters.
- Field Manual: the archive binder, 38 approved pages (347 drafts in debug builds).
- Watchdog submits what's typed when time runs out; the reveal can be hidden to collect props; the cursor leans
  toward the mouse.
