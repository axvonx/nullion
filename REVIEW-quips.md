# Quip review: facts to correct on 17 picks

The 196 quips a model drafted for Bit Flip and Works on my machine picks (2026-12-14 and the 82 drafts of 2026-12-24) went in
unchecked. This is the fact check of 2026-12-25. Biggest errors first. A ticked item is one Claude recommends rewording as shown;
these are notes on your picks, so nothing changes until you say so.

**How to hand back:** untick to leave a quip as it is, or write your own in its owner line (`owner: <your quip>`). Then tell Claude,
and it applies the ticked ones.

**How it was checked:** Sonnet 5.6 compared each quip with its Wikipedia article, and Claude read the passages and other pages behind
every flag. In 54 quips the article backs every claim. In most of the rest it backs only some, or there is no article, and the
model believed what was left; a few of those were also checked against primary pages (specs, documentation, project sites). Jokes read
too literally were dropped (sleep sort, BLACKHOLE, Dired, MANUALLY_INITIATED_CRASH).

## Wrong facts, biggest first

- [x] **1. Sony Handheld Engine** · `system-on-chip` · Bit Flip
  - now: Inside the 2004 PlayStation Portable: one chip with two MIPS R4000-based cores, Allegrex for games and the Media Engine for video, plus the GPU and its embedded DRAM.
  - problem: It describes a different chip, the PlayStation Portable's processor.
  - proposed: Sony's own ARM chip, announced in July 2003 for a single family of machines: its CLIÉ handhelds.
  - source: https://en.wikipedia.org/wiki/Sony_Handheld_Engine
- [x] **2. ophiuchus** · `emoji` · Bit Flip
  - now: The Sun passes through this constellation every December, but astrology stops at twelve signs. Unicode encoded it right after Pisces anyway.
  - problem: Pisces is U+2653 and the next character is the white chess king; Ophiuchus is U+26CE.
  - proposed: The Sun passes through this constellation every December, but astrology stops at twelve signs. Unicode has thirteen.
  - source: the Unicode character names (checked with Python)
- [x] **3. Video Encoded Invisible Light** · `copy-protection` · Bit Flip
  - now: The light signal hidden in the 1987 TV show Captain Power so toy guns could shoot back was later pitched as a copy-protection mark for analog video.
  - problem: Captain Power used Mattel's own signal, one you could see. VEIL came from Koplar and first reached shops in 2004 with Batman toys.
  - proposed: The hidden TV signal that made toy Batmobiles react to The Batman cartoon was later pitched as a copy-protection mark for analog video.
  - source: http://www.veilinteractive.com/about/ ; https://en.wikipedia.org/wiki/Video_Encoded_Invisible_Light
- [x] **4. Parrot virtual machine** · `process-vm` · Works on my machine
  - now: it began as an April Fools' joke.
  - problem: Only the name came from the joke; the virtual machine was a serious part of the Perl 6 effort.
  - proposed: it was named after an April Fools' joke.
  - source: https://en.wikipedia.org/wiki/Parrot_virtual_machine
- [x] **5. Micral N** · `personal-computer-1970s` · Bit Flip
  - now: France got there in 1973, two years before the Altair: the Computer History Museum calls it the earliest commercial non-kit personal computer based on a microprocessor.
  - problem: The museum says "one of the earliest", not "the earliest".
  - proposed: France got there in 1973, two years before the Altair: the Computer History Museum calls it one of the earliest commercial, non-kit personal computers.
  - source: https://www.computerhistory.org/timeline/1973/
- [x] **6. Erwise** · `web-browser` · Bit Flip
  - now: Written by four Helsinki University of Technology students and released in April 1992, it was the first widely available graphical web browser, a year before Mosaic.
  - problem: The first graphical browser was Tim Berners-Lee's own, on NeXT. Erwise was first on the X Window System.
  - proposed: Written by four Helsinki University of Technology students and released in April 1992, it was the first web browser for the X Window System, a year before Mosaic.
  - source: https://en.wikipedia.org/wiki/Erwise
- [x] **7. PAC418** · `cpu-socket` · Bit Flip
  - now: It held the original Itanium, Merced, Intel's long-delayed 2001 IA-64 debut that sold so poorly the press nicknamed it the Itanic.
  - problem: "Itanic" did not come from poor sales: it appeared when Intel announced the name in October 1999, before the chip shipped.
  - proposed: It held the original Itanium, Merced, Intel's long-delayed 2001 IA-64 debut, which had been nicknamed the Itanic since the name was announced in 1999.
  - source: https://eejournal.com/article/news-flash-itanic-still-sinking (search summary, page not opened)
- [x] **8. Web of Trust** · `browser-extension` · Bit Flip
  - now: It rated which sites you could trust until German broadcaster NDR reported in 2016 that its users' browsing histories were being sold.
  - problem: "until" says it stopped in 2016. It was pulled from the extension stores and later came back.
  - proposed: It rated which sites you could trust; in 2016 German broadcaster NDR reported that its users' browsing histories were being sold.
  - source: model knowledge only: the pages read do not cover it
- [x] **9. ALOHAnet** · `wireless-technology` · Bit Flip
  - now: It linked the Hawaiian islands by radio packets in 1971, and its habit of transmitting, colliding and retrying at random helped inspire Ethernet.
  - problem: The first link, in June 1971, was on Oahu; relays to the other islands came later.
  - proposed: It put University of Hawaii terminals on the air by radio packets in 1971, and its habit of transmitting, colliding and retrying at random helped inspire Ethernet.
  - source: https://en.wikipedia.org/wiki/ALOHAnet
- [x] **10. OODT** · `apache-project` · Bit Flip
  - now: Built at NASA's Jet Propulsion Laboratory to manage science data, it became the first NASA-developed top-level Apache project in 2011.
  - problem: It became a top-level project in November 2010, not 2011.
  - proposed: Built at NASA's Jet Propulsion Laboratory to manage science data, it was the first NASA project at the Apache Software Foundation, and a top-level one by November 2010.
  - source: https://en.wikipedia.org/wiki/Apache_OODT
- [x] **11. PC Weasel 2000** · `graphics-card` · Bit Flip
  - now: An ISA card that poses as the PC's video adapter but never drives a monitor, turning the text screen into a serial console instead.
  - problem: It was sold in ISA and PCI versions.
  - proposed: A card that poses as the PC's video adapter but never drives a monitor, turning the text screen into a serial console instead.
  - source: https://en.wikipedia.org/wiki/PC_Weasel_2000
- [x] **12. AN/GSQ-16 Automatic Language Translator** · `machine-translation` · Bit Flip
  - now: Its Russian-English dictionary lived on a spinning glass disc read by light, and the US Air Force used it to translate Soviet technical literature in the early 1960s.
  - problem: The early-1960s disc was plastic; the glass one came with the 1964 upgrade.
  - proposed: Its Russian-English dictionary lived on a spinning optical disc, and the US Air Force used it to translate Soviet technical literature in the 1960s.
  - source: https://en.wikipedia.org/wiki/AN/GSQ-16_Automatic_Language_Translator
- [x] **13. proof-number search** · `game-ai-technique` · Bit Flip
  - now: Victor Allis introduced it in 1994 and used it to prove the first player wins Gomoku; Jonathan Schaeffer's 2007 proof that checkers is a draw leaned on it too.
  - problem: The paper is from 1994, but Allis was already using the method, so "introduced it in 1994 and used it" has the order wrong.
  - proposed: Victor Allis published it in 1994 and used it on Gomoku, which he proved the first player wins; Jonathan Schaeffer's 2007 proof that checkers is a draw leaned on it too.
  - source: https://dblp.org/rec/journals/ai/AllisMH94
- [x] **14. Denali** · `hypervisor` · Bit Flip
  - now: Whitaker, Shaw and Gribble's OSDI 2002 paper is credited as the first use of 'paravirtualization' in the literature, a year before Xen made it famous.
  - problem: The first use is credited to the team's 2002 technical report, not their OSDI paper.
  - proposed: Whitaker, Shaw and Gribble's 2002 report on it is credited as the first use of 'paravirtualization' in the literature, a year before Xen made it famous.
  - source: https://en.wikipedia.org/wiki/Paravirtualization
- [x] **15. Foonly** · `defunct-computer-company` · Bit Flip
  - now: Its F-1, a one-off PDP-10-compatible machine built for Triple-I, rendered much of the CGI in Disney's 1982 film Tron.
  - problem: The article says "some" of the imagery; several companies shared the work.
  - proposed: Its F-1, a one-off PDP-10-compatible machine built for Triple-I, rendered some of the CGI in Disney's 1982 film Tron.
  - source: https://en.wikipedia.org/wiki/Foonly
- [x] **16. Susning.nu** · `wiki` · Bit Flip
  - now: Sweden's largest early wiki, started by Lars Aronsson in 2001, shut off public editing in April 2004 because vandalism and spam had become unmanageable.
  - problem: In 2004 the reason was vandalism; the spammer in the article is from 2008.
  - proposed: Sweden's largest early wiki, started by Lars Aronsson in 2001, shut off public editing in April 2004 because of vandalism.
  - source: https://en.wikipedia.org/wiki/Susning.nu
- [x] **17. Yet Another Multicolumn Layout** · `css-framework` · Bit Flip
  - now: Dirk Jesse's 2005 framework predates Blueprint CSS (2007) as one of the first reusable CSS layout frameworks, yet lost its acronym to a data format.
  - problem: The data format had the acronym first (2001), so the framework never lost it.
  - proposed: Dirk Jesse's 2005 framework predates Blueprint CSS (2007) as one of the first reusable CSS layout frameworks. The acronym was already taken.
  - source: model knowledge only: no article
