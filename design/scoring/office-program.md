# Scoring: office-program (Name a Microsoft Office program)

37 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 4 (11%) | 4 | 0 |
| npe | 8 (22%) | 6 | 0 |
| leak | 9 (24%) | 7 | 0 |
| race | 4 (11%) | 11 | 0 |
| heisenbug | 12 (32%) | 9 | 0 |

Same tier as today: 20/37 (54%).

## Off-by-one (4)

Word 6.3 [42921c 29097q 1f 0s 0p], Excel 6.1 [35206c 313276q 1f 0s 0p], PowerPoint 5.7 [17939c 8617q 1f 0s 0p], Outlook 4.8 [49729c 6057q 1f 0s 0p]

## Null pointer exception (8)

Teams 4.0* [44991c 5774q 3f 0s 0p], Access 3.2 [9732c 58518q 0f 0s 0p], OneNote 2.8 [4593c 1039q 1f 0s 0p], Visio 2.3 [3673c 1980q 1f 0s 0p], Project 2.1 [4748c 1205q 0f 0s 0p], Forms 1.7 [3825c 113841q 0f 0s 0p]^, Delve 0.9 [0c 0q 21f 24989s 0p]^, InterConnect 0.5 [43118c 0q 0f 0s 0p]^

## Memory leak (9)

Skype for Business 2.0 [2009c 818q 6f 0s 0p], FrontPage 1.9 [3377c 120q 0f 0s 0p], To Do 1.8 [605c 265q 0f 0s 0p], Publisher 1.7 [8858c 118q 2f 0s 0p], Planner 1.5 [1155c 110q 0f 0s 0p], SharePoint Designer 1.4 [350c 1142q 0f 0s 0p], Lists 1.3 [0c 141576q 0f 0s 0p], InfoPath 1.2 [575c 1038q 0f 0s 0p], Office Document Imaging 0.5 [0c 64q 0f 0s 0p]

## Race condition (4)

Viva Engage 1.3 [4034c 0q 0f 0s 0p], Clipchamp 1.1 [2326c 4q 0f 0s 0p], Sway 1.0 [1269c 0q 34f 0s 0p], Document Scanning 0.6 [0c 29q 0f 0s 0p]

## Heisenbug (12)

Picture Manager 1.3 [524c 0q 0f 0s 0p], Entourage 1.2 [233c 0q 0f 0s 0p], Stream 1.2 [741c 0q 5f 0s 0p], Bookings 1.2 [412c 0q 0f 0s 0p], Photo Editor 1.1 [0c 0q 0f 0s 0p], Microsoft Lens 1.1 [0c 0q 0f 0s 0p], Clip Organizer 1.1 [0c 0q 0f 0s 0p], Loop 1.1 [1434c 0q 0f 0s 0p], Binder 0.8 [0c 0q 1f 0s 0p], Schedule+ 0.8 [0c 0q 0f 0s 0p], PhotoDraw 0.7 [241c 0q 0f 0s 0p], Data Analyzer 0.6 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
