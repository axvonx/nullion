# Scoring: gui-widget (Name a GUI widget)

187 answers (Bit Flip and Works on my machine left out); 30 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 19 (10%) | 19 | 0 |
| npe | 72 (39%) | 72 | 0 |
| leak | 20 (11%) | 20 | 0 |
| race | 1 (1%) | 1 | 0 |
| heisenbug | 75 (40%) | 75 | 0 |

Same tier as today: 187/187 (100%).

## Off-by-one (19)

button 6.5 [312c 461q 1f 0s 0p], text field 5.8 [0c 12705q 0f 0s 0p], checkbox 5.6 [2688c 29956q 1f 0s 0p], drop-down list 5.3 [862c 22036q 0f 0s 0p], radio button 5.2 [1863c 12011q 1f 0s 0p], progress bar 5.1 [664c 7620q 1f 0s 0p], icon 5.0* [1326c 0q 0f 0s 0p], search box 5.0* [854c 1027q 0f 0s 0p], context menu 5.0* [657c 5379q 0f 0s 0p], toggle switch 5.0* [340c 96q 3f 0s 0p], sidebar 5.0* [142c 2310q 0f 0s 0p], date picker 5.0* [100c 16805q 0f 0s 0p], menu 5.0 [0c 0q 3f 0s 0p], dialog 4.9 [758c 12446q 42f 14s 0p], scroll bar 4.8 [720c 6551q 0f 0s 0p], label 4.8 [0c 73q 0f 0s 0p], menu bar 4.6 [637c 1035q 1f 0s 0p], toolbar 4.5 [1038c 3801q 0f 0s 0p], tab 4.5 [0c 14881q 2f 0s 0p]

## Null pointer exception (72)

tooltip 4.3 [1326c 7247q 0f 0s 0p], slider 4.3 [170c 1364q 1f 0s 0p], list 4.3 [0c 52680q 0f 0s 0p], hamburger menu 4.3 [0c 742q 0f 0s 0p], data grid 4.3 [75c 26815q 2f 0s 0p], status bar 4.2 [502c 2475q 1f 0s 0p], text area 4.2 [0c 6403q 0f 0s 0p], file chooser 4.1 [123c 21147q 0f 0s 0p], combo box 4.1 [694c 18130q 0f 0s 0p], tree view 4.0 [217c 9535q 2f 0s 0p], list box 4.0 [192c 11837q 0f 0s 0p], hyperlink 4.0* [13528c 19202q 4f 0s 0p], address bar 4.0* [8314c 367q 0f 0s 0p], breadcrumb 4.0* [2239c 1158q 0f 0s 0p], title bar 4.0* [874c 883q 0f 0s 0p], navigation bar 4.0* [452c 6118q 0f 0s 0p], panel 4.0* [0c 0q 0f 0s 0p], color picker 4.0* [0c 881q 1f 0s 0p], password field 4.0* [0c 138q 1f 0s 0p], autocomplete 4.0* [0c 18302q 2f 0s 0p], toast 4.0* [0c 0q 4f 0s 0p], Menu button 4.0* [0c 0q 0f 0s 0p], popover 3.4 [129c 11217q 0f 0s 0p], spinner 3.1 [153c 303q 3f 0s 0p], group box 3.0 [58c 522q 11f 0s 0p], ribbon 3.0* [4896c 0q 0f 0s 0p], card 3.0* [0c 0q 0f 0s 0p], toggle button 3.0* [0c 1232q 0f 0s 0p], rich text editor 3.0* [0c 1112q 0f 0s 0p], overflow menu 3.0* [0c 95q 0f 0s 0p], Date input 3.0* [0c 312q 0f 0s 0p], File upload 3.0* [0c 28517q 0f 0s 0p], Arrow button 3.0* [0c 0q 0f 0s 0p], calendar 3.0 [0c 334q 0f 0s 0p], bottom navigation 2.9 [0c 106q 0f 0s 0p], split pane 2.9 [111c 131q 13f 0s 0p], app bar 2.9 [0c 8895q 0f 0s 0p], navigation drawer 2.9 [0c 5795q 0f 0s 0p], Button group 2.9 [0c 207q 0f 0s 0p], range slider 2.8 [0c 427q 0f 0s 0p], inspector window 2.8 [25c 0q 3f 0s 0p], rating 2.8 [0c 0q 0f 0s 0p], Scrolled window 2.8 [0c 7020q 0f 0s 0p], Header bar 2.7 [0c 0q 0f 0s 0p], Clock 2.7 [0c 0q 1f 0s 0p], snackbar 2.7 [0c 515q 0f 0s 0p], banner 2.7 [0c 0q 1f 0s 0p], pagination 2.7 [0c 0q 0f 0s 0p], divider 2.6 [0c 0q 0f 0s 0p], accordion 2.6 [296c 22q 0f 0s 0p], color wheel 2.6 [0c 34q 1f 0s 0p], checked list box 2.5 [0c 472q 0f 0s 0p], carousel 2.5 [0c 6275q 0f 0s 0p], floating action button 2.4 [0c 1855q 0f 0s 0p], chart 2.4 [0c 0q 0f 0s 0p], Options menu 2.4 [0c 454q 0f 0s 0p], bottom sheet 2.4 [0c 1253q 0f 0s 0p], time picker 2.4 [0c 1545q 0f 0s 0p], Lightbox 2.4 [0c 2451q 1f 0s 0p], badge 2.3 [0c 0q 0f 0s 0p] ...

## Memory leak (20)

property grid 2.0 [0c 954q 0f 0s 0p], action sheet 2.0 [0c 44q 0f 0s 0p], Property sheet 1.9 [2890c 94q 0f 0s 0p], masked input 1.8 [0c 233q 0f 0s 0p], Scheduler 1.7 [0c 3567q 0f 0s 0p], Task dialog 1.6 [0c 57q 0f 0s 0p], system menu 1.6 [0c 30q 0f 0s 0p], balloon tip 1.5 [0c 66q 1f 0s 0p], Pivot grid 1.5 [0c 9074q 0f 0s 0p], timeline 1.5 [0c 1208q 0f 0s 0p], Treegrid 1.4 [0c 284q 0f 0s 0p], Hot Key 1.1 [0c 827q 0f 0s 0p], speed dial 1.1 [0c 33q 0f 0s 0p], Signature pad 1.1 [0c 165q 0f 0s 0p], Strip chart 1.0 [0c 46q 0f 0s 0p], Treemap 0.8 [0c 1580q 1f 0s 0p], Query builder 0.8 [0c 2570q 0f 0s 0p], Org chart 0.7 [0c 203q 0f 0s 0p], Gantt chart 0.6 [0c 878q 0f 0s 0p], avatar 0.6 [4351c 443q 0f 0s 0p]

## Race condition (1)

magnifier 1.5 [0c 0q 22f 0s 0p]

## Heisenbug (75)

gauge 2.0 [0c 0q 0f 0s 0p], tri-state checkbox 2.0 [0c 0q 0f 0s 0p], command palette 2.0 [85c 2q 0f 0s 0p], adjustment handle 2.0 [31c 0q 0f 0s 0p], chip 1.9 [179c 0q 0f 0s 0p], marquee 1.8 [0c 0q 0f 0s 0p], cascader 1.8 [0c 0q 0f 0s 0p], Header control 1.8 [0c 0q 0f 0s 0p], Color well 1.8 [0c 0q 1f 0s 0p], Split menu 1.8 [0c 0q 0f 0s 0p], scrubber 1.8 [0c 0q 0f 0s 0p], skeleton screen 1.7 [0c 0q 2f 0s 0p], color swatch 1.7 [0c 0q 0f 0s 0p], popconfirm 1.7 [0c 0q 0f 0s 0p], Virtual joystick 1.7 [0c 0q 0f 0s 0p], Tear-off menu 1.7 [0c 0q 0f 0s 0p], fader 1.7 [0c 0q 0f 0s 0p], palette window 1.7 [59c 0q 0f 0s 0p], disclosure triangle 1.7 [99c 0q 1f 0s 0p], Thumbwheel 1.6 [0c 0q 0f 0s 0p], stepper 1.6 [0c 0q 1f 0s 0p], navigation rail 1.6 [0c 0q 0f 0s 0p], pie menu 1.6 [483c 0q 0f 0s 0p], tag input 1.6 [0c 0q 0f 0s 0p], hover card 1.5 [0c 0q 0f 0s 0p], Column view 1.5 [0c 4q 0f 0s 0p], angle slider 1.5 [0c 0q 0f 0s 0p], panner 1.5 [0c 0q 0f 0s 0p], wheel picker 1.4 [0c 0q 1f 0s 0p], IP address control 1.4 [0c 0q 0f 0s 0p], menu extra 1.4 [59c 8q 0f 0s 0p], Size grip 1.3 [0c 7q 0f 0s 0p], heads-up display 1.3 [0c 0q 0f 0s 0p], Alpha slider 1.3 [0c 0q 0f 0s 0p], minimap 1.3 [0c 0q 3f 0s 0p], cycle button 1.3 [83c 0q 0f 0s 0p], inventory grid 1.2 [0c 0q 0f 0s 0p], LED indicator 1.2 [0c 0q 0f 0s 0p], Skip link 1.1 [0c 0q 0f 0s 0p], infobar 1.1 [49c 0q 0f 0s 0p], Curve editor 1.1 [0c 0q 0f 0s 0p], pushpin 1.1 [0c 0q 3f 0s 0p], Waveform display 1.1 [0c 0q 0f 0s 0p], compare slider 1.1 [0c 0q 0f 0s 0p], tour 1.1 [0c 0q 0f 0s 0p], Cascade button 1.1 [0c 0q 0f 0s 0p], Rebar 1.1 [0c 0q 16f 0s 0p], Node editor 1.1 [0c 0q 5f 0s 0p], transfer list 1.0 [24c 4q 0f 0s 0p], VU meter 1.0 [0c 0q 1f 0s 0p], XY pad 1.0 [0c 0q 0f 0s 0p], Animation control 1.0 [0c 0q 0f 0s 0p], Ruler 1.0* [0c 0q 4f 0s 0p], Dialogue wheel 1.0 [0c 0q 0f 0s 0p], Toggletip 0.9 [0c 0q 0f 0s 0p], function key bar 0.9 [0c 0q 0f 0s 0p], Gradient editor 0.9 [0c 0q 0f 0s 0p], Hotbox 0.8 [0c 0q 1f 0s 0p], View cube 0.8 [0c 0q 0f 0s 0p], Fisheye menu 0.8 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
