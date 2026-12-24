# Scoring: language-designer (Name a programming language designer)

328 answers (Bit Flip and Works on my machine left out); 19 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 5 (2%) | 5 | 0 |
| npe | 49 (15%) | 40 | 0 |
| leak | 3 (1%) | 14 | 0 |
| race | 17 (5%) | 99 | 0 |
| heisenbug | 254 (77%) | 170 | 0 |

Same tier as today: 232/328 (71%).

## Off-by-one (5)

Dennis Ritchie 5.5 [18273c 0q 0f 0s 94p], Guido van Rossum 5.3 [18326c 0q 0f 0s 75p], James Gosling 5.0 [5330c 0q 1f 0s 61p], Bjarne Stroustrup 4.9 [8846c 0q 0f 0s 247p], Brendan Eich 4.9 [0c 0q 0f 0s 169p]

## Null pointer exception (49)

Brian Kernighan 4.2 [8575c 0q 0f 0s 199p], Grace Hopper 4.2 [32252c 0q 2f 0s 0p], Ken Thompson 4.2 [15211c 0q 0f 0s 196p], Anders Hejlsberg 4.1 [3862c 0q 1f 0s 117p], John McCarthy 4.0* [15269c 0q 0f 0s 64p], Alan Kay 4.0* [5567c 0q 0f 0s 0p], Yukihiro Matsumoto 4.0* [2409c 0q 0f 0s 6p], Niklaus Wirth 4.0 [2941c 0q 0f 0s 63p], Larry Wall 4.0 [1873c 0q 0f 0s 0p], John Backus 3.4 [2502c 0q 0f 0s 18p], Tony Hoare 3.3 [3763c 0q 0f 0s 98p], Chris Lattner 3.2 [4046c 0q 0f 0s 156p], Rob Pike 3.1 [3421c 0q 7f 0s 0p], John Ousterhout 3.1 [2012c 0q 0f 0s 124p], Rasmus Lerdorf 3.0* [18668c 0q 0f 0s 15p], Donald Knuth 3.0* [14351c 91q 0f 0s 819p], Edsger W. Dijkstra 3.0* [14183c 1921q 0f 0s 611p], Paul Graham 3.0* [13883c 0q 0f 0s 0p], Barbara Liskov 3.0 [3271c 0q 0f 0s 83p], Joe Armstrong 2.9 [663c 0q 0f 0s 85p], Graydon Hoare 2.8 [0c 0q 0f 0s 32p], Bill Joy 2.7 [4356c 0q 0f 0s 0p], Stephen R. Bourne 2.6 [996c 0q 0f 0s 7p], Guy L. Steele Jr. 2.5 [1197c 0q 0f 0s 47p], Bertrand Meyer 2.4 [741c 0q 0f 0s 14p], Hal Abelson 2.4 [807c 0q 0f 0s 11p], Alan Perlis 2.4 [1044c 0q 0f 0s 67p], Jeremy Ashkenas 2.4 [210c 0q 0f 0s 5p], Vitalik Buterin 2.4 [11809c 0q 0f 0s 0p], Cleve Moler 2.4 [0c 0q 0f 0s 0p], Robin Milner 2.4 [499c 0q 0f 0s 0p], Stephen Wolfram 2.3 [13218c 0q 0f 0s 152p], Jeffrey Snover 2.2 [0c 0q 0f 0s 12p], Stefan Karpinski 2.2 [252c 0q 0f 0s 0p], Rich Hickey 2.2 [1412c 0q 0f 0s 0p], Ross Ihaka 2.2 [0c 0q 0f 0s 4p], Walter Bright 2.2 [403c 0q 0f 0s 0p], Ole-Johan Dahl 2.2 [453c 0q 0f 0s 3p], David Korn 2.1 [313c 0q 0f 0s 0p], Simon Peyton Jones 2.1 [897c 0q 0f 0s 44p], Martin Odersky 2.1 [1051c 0q 0f 0s 36p], Jonathan Blow 2.1 [50064c 0q 0f 0s 0p], Mitchel Resnick 2.0 [866c 0q 0f 0s 2p], Tim Berners-Lee 2.0* [46109c 0q 6f 0s 226p], Seymour Papert 2.0 [3043c 0q 0f 0s 46p], Alfred Aho 2.0* [1363c 0q 0f 0s 3p], Steve Wozniak 1.7 [61924c 0q 0f 0s 0p]^, Terry A. Davis 1.4 [47227c 0q 0f 0s 27p]^, Tim Sweeney 1.2 [36508c 0q 0f 0s 0p]^

## Memory leak (3)

Konrad Zuse 1.3 [6585c 0q 2f 0s 76p], Herbert A. Simon 0.7 [8132c 0q 0f 0s 5p], Paul Allen 0.0* [48099c 0q 0f 0s 0p]

## Race condition (17)

Andrei Alexandrescu 2.0 [656c 0q 0f 0s 19p], Peter Naur 1.9 [874c 0q 0f 0s 74p], Gary Kildall 1.9 [2872c 0q 0f 0s 40p], Kenneth E. Iverson 1.6 [842c 0q 0f 0s 18p], John Warnock 1.5 [3344c 0q 0f 0s 4p], Dan Ingalls 1.5 [377c 0q 0f 0s 22p], Why the lucky stiff 1.4 [1169c 0q 0f 0s 19p], Philip Wadler 1.4 [468c 0q 0f 0s 61p], José Valim 1.3 [0c 0q 0f 0s 40p], Joseph Weizenbaum 1.3 [4713c 0q 0f 0s 24p], Sophie Wilson 1.3 [3459c 0q 0f 0s 0p], John Mauchly 1.1 [1124c 0q 0f 0s 22p], Allen Newell 1.1 [1943c 0q 0f 0s 3p], Edgar F. Codd 1.0* [2961c 0q 1f 0s 4p], Ginger Bill 1.0* [0c 0q 0f 0s 30p], Charles Geschke 0.8 [2240c 0q 0f 0s 4p], Kathleen Booth 0.3 [1828c 0q 0f 0s 1p]

## Heisenbug (254)

John Chambers 2.0 [148c 0q 0f 0s 0p], Gavin Wood 2.0 [0c 0q 0f 0s 0p], Robert Griesemer 1.9 [1089c 0q 0f 0s 16p], Jeff Bezanson 1.9 [374c 0q 0f 0s 2p], Thomas E. Kurtz 1.9 [370c 0q 0f 0s 2p], Butler Lampson 1.9 [407c 0q 0f 0s 7p], Don Syme 1.9 [284c 0q 0f 0s 12p], Zeev Suraski 1.9 [0c 0q 0f 0s 0p], Luca Cardelli 1.9 [292c 0q 0f 0s 6p], Robert Harper 1.8 [145c 0q 0f 0s 0p], Casey Reas 1.8 [0c 0q 0f 0s 2p], Robert Gentleman 1.8 [725c 0q 0f 0s 0p], Victor Yngve 1.7 [0c 0q 0f 0s 1p], Adele Goldberg 1.7 [1060c 0q 0f 0s 0p], Lars Bak 1.7 [623c 0q 0f 0s 12p], Roberto Ierusalimschy 1.7 [1137c 0q 0f 0s 10p], Benjamin C. Pierce 1.7 [215c 0q 0f 0s 0p], John C. Reynolds 1.7 [178c 0q 0f 0s 0p], Wayne Ratliff 1.7 [0c 0q 0f 0s 2p], Leonardo de Moura 1.6 [0c 0q 0f 0s 7p], Kristen Nygaard 1.6 [741c 0q 0f 0s 14p], Gerard J. Holzmann 1.6 [138c 0q 0f 0s 3p], James Strachan 1.6 [0c 0q 0f 0s 0p], Alan Edelman 1.6 [632c 0q 0f 0s 0p], Gilad Bracha 1.6 [0c 0q 0f 0s 6p], Dylan Beattie 1.5 [0c 0q 0f 0s 11p], Xavier Leroy 1.5 [765c 0q 0f 0s 10p], Ian Buck 1.5 [0c 0q 0f 0s 8p], Gerald Jay Sussman 1.5 [930c 0q 0f 0s 11p], J. J. Allaire 1.5 [0c 0q 0f 0s 0p], Erik Meijer 1.4 [583c 0q 0f 0s 7p], Robby Findler 1.4 [60c 0q 0f 0s 1p], Per Brinch Hansen 1.4 [200c 0q 0f 0s 8p], Charles H. Moore 1.4 [709c 0q 0f 0s 0p], Greg Morrisett 1.4 [185c 0q 0f 0s 1p], Gregor Kiczales 1.4 [188c 0q 0f 0s 8p], Raymond Boyce 1.4 [0c 0q 0f 0s 2p], Slava Pestov 1.4 [0c 0q 0f 0s 3p], Michael Kölling 1.3 [0c 0q 0f 0s 1p], Hampton Catlin 1.3 [149c 0q 0f 0s 1p], Brian Silverman 1.3 [92c 0q 0f 0s 0p], Ola Bini 1.3 [0c 0q 0f 0s 2p], Alain Colmerauer 1.3 [269c 0q 0f 0s 6p], Evan Czaplicki 1.3 [0c 0q 0f 0s 15p], Uri Wilensky 1.3 [154c 0q 0f 0s 0p], Robert M. Graham 1.2 [15c 0q 0f 0s 0p], Mads Tofte 1.2 [0c 0q 0f 0s 2p], Eelco Dolstra 1.2 [0c 0q 0f 0s 6p], Andrey Breslav 1.2 [0c 0q 0f 0s 0p], Tom Duff 1.2 [168c 0q 0f 0s 0p], Katherine Yelick 1.2 [435c 0q 0f 0s 0p], Brad Cox 1.2 [337c 0q 0f 0s 0p], Luiz Henrique de Figueiredo 1.2 [0c 0q 0f 0s 0p], James Noble 1.2 [35c 0q 0f 0s 0p], Robert Kowalski 1.2 [298c 0q 0f 0s 2p], Jean Ichbiah 1.2 [396c 0q 0f 0s 4p], Pat Hanrahan 1.2 [879c 0q 0f 0s 0p], Carl Sassenrath 1.2 [181c 0q 0f 0s 9p], Martin Richards 1.2 [239c 0q 0f 0s 0p], Don Woods 1.2 [225c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
