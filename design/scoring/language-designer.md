# Scoring: language-designer (Name a programming language designer)

138 answers (Bit Flip and Works on my machine left out); 12 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 5 (4%) | 6 | 0 |
| npe | 39 (28%) | 16 | 0 |
| leak | 2 (1%) | 26 | 0 |
| race | 3 (2%) | 34 | 0 |
| heisenbug | 89 (64%) | 56 | 0 |

Same tier as today: 71/138 (51%).

## Off-by-one (5)

Dennis Ritchie 5.5 [18273c 0q 0f 0s], Guido van Rossum 5.3 [18326c 0q 0f 0s], James Gosling 5.0 [5330c 0q 1f 0s], Bjarne Stroustrup 4.9 [8846c 0q 0f 0s], Brendan Eich 4.9 [0c 0q 0f 0s]

## Null pointer exception (39)

Brian Kernighan 4.2 [8575c 0q 0f 0s], Grace Hopper 4.2 [32252c 0q 2f 0s], Ken Thompson 4.2 [15211c 0q 0f 0s], Anders Hejlsberg 4.1 [3862c 0q 1f 0s], John McCarthy 4.0* [15269c 0q 0f 0s], Alan Kay 4.0* [5567c 0q 0f 0s], Yukihiro Matsumoto 4.0* [2409c 0q 0f 0s], Niklaus Wirth 4.0 [2941c 0q 0f 0s], Larry Wall 4.0 [1873c 0q 0f 0s], John Backus 3.4 [2502c 0q 0f 0s], Tony Hoare 3.3 [3763c 0q 0f 0s], Chris Lattner 3.2 [4046c 0q 0f 0s], Rob Pike 3.1 [3421c 0q 7f 0s], John Ousterhout 3.1 [2012c 0q 0f 0s], Rasmus Lerdorf 3.0* [18668c 0q 0f 0s], Donald Knuth 3.0* [14351c 91q 0f 0s], Edsger W. Dijkstra 3.0* [14183c 1921q 0f 0s], Paul Graham 3.0* [13883c 0q 0f 0s], Barbara Liskov 3.0 [3271c 0q 0f 0s], Joe Armstrong 2.9 [663c 0q 0f 0s], Graydon Hoare 2.8 [0c 0q 0f 0s], Stephen R. Bourne 2.6 [996c 0q 0f 0s], Guy L. Steele Jr. 2.5 [1197c 0q 0f 0s], Bertrand Meyer 2.4 [741c 0q 0f 0s], Alan Perlis 2.4 [1044c 0q 0f 0s], Jeremy Ashkenas 2.4 [210c 0q 0f 0s], Robin Milner 2.4 [499c 0q 0f 0s], Stephen Wolfram 2.3 [13218c 0q 0f 0s], Rich Hickey 2.2 [1412c 0q 0f 0s], Ross Ihaka 2.2 [0c 0q 0f 0s], Walter Bright 2.2 [403c 0q 0f 0s], Ole-Johan Dahl 2.2 [453c 0q 0f 0s], David Korn 2.1 [313c 0q 0f 0s], Simon Peyton Jones 2.1 [897c 0q 0f 0s], Martin Odersky 2.1 [1051c 0q 0f 0s], Tim Berners-Lee 2.0* [46109c 0q 6f 0s], Seymour Papert 2.0 [3043c 0q 0f 0s], Alfred Aho 2.0* [1363c 0q 0f 0s], Terry A. Davis 1.4 [47227c 0q 0f 0s]^

## Memory leak (2)

Konrad Zuse 1.3 [6585c 0q 2f 0s], Herbert A. Simon 0.7 [8132c 0q 0f 0s]

## Race condition (3)

John Warnock 1.5 [3344c 0q 0f 0s], Charles Geschke 0.8 [2240c 0q 0f 0s], Kathleen Booth 0.3 [1828c 0q 0f 0s]

## Heisenbug (89)

John Chambers 2.0 [148c 0q 0f 0s], Robert Griesemer 1.9 [1089c 0q 0f 0s], Peter Naur 1.9 [874c 0q 0f 0s], Jeff Bezanson 1.9 [374c 0q 0f 0s], Thomas E. Kurtz 1.9 [370c 0q 0f 0s], Don Syme 1.9 [284c 0q 0f 0s], Luca Cardelli 1.9 [292c 0q 0f 0s], Robert Gentleman 1.8 [725c 0q 0f 0s], Adele Goldberg 1.7 [1060c 0q 0f 0s], Lars Bak 1.7 [623c 0q 0f 0s], Roberto Ierusalimschy 1.7 [1137c 0q 0f 0s], John C. Reynolds 1.7 [178c 0q 0f 0s], Kenneth E. Iverson 1.6 [842c 0q 0f 0s], Kristen Nygaard 1.6 [741c 0q 0f 0s], Gerard J. Holzmann 1.6 [138c 0q 0f 0s], Alan Edelman 1.6 [632c 0q 0f 0s], Xavier Leroy 1.5 [765c 0q 0f 0s], Gerald Jay Sussman 1.5 [930c 0q 0f 0s], Why the lucky stiff 1.4 [1169c 0q 0f 0s], Philip Wadler 1.4 [468c 0q 0f 0s], Per Brinch Hansen 1.4 [200c 0q 0f 0s], Charles H. Moore 1.4 [709c 0q 0f 0s], Gregor Kiczales 1.4 [188c 0q 0f 0s], Alain Colmerauer 1.3 [269c 0q 0f 0s], Brad Cox 1.2 [337c 0q 0f 0s], Robert Kowalski 1.2 [298c 0q 0f 0s], Jean Ichbiah 1.2 [396c 0q 0f 0s], Carl Sassenrath 1.2 [181c 0q 0f 0s], Martin Richards 1.2 [239c 0q 0f 0s], Paul Hudak 1.2 [129c 0q 0f 0s], John Mauchly 1.1 [1124c 0q 0f 0s], Rod Burstall 1.1 [74c 0q 0f 0s], Brian Reid 1.1 [173c 0q 0f 0s], Matthias Felleisen 1.1 [270c 0q 0f 0s], Jean E. Sammet 1.1 [501c 0q 0f 0s], David Turner 1.1 [157c 0q 0f 0s], William Wulf 1.1 [110c 0q 0f 0s], David J. Farber 1.0 [292c 0q 0f 0s], Peter Landin 1.0 [269c 0q 0f 0s], Adin Falkoff 1.0 [0c 0q 0f 0s], John G. Kemeny 1.0* [1309c 0q 0f 0s], Donald Chamberlin 1.0* [1043c 0q 0f 0s], Peter J. Weinberger 1.0* [378c 0q 0f 0s], David Ungar 1.0 [177c 0q 0f 0s], Greg Nelson 1.0 [27c 0q 0f 0s], Matthew Flatt 1.0 [240c 0q 0f 0s], Arvind 1.0 [233c 0q 0f 0s], David H. Munro 1.0 [0c 0q 0f 0s], Anthony C. Hearn 0.9 [36c 0q 0f 0s], Mike Cowlishaw 0.9 [177c 0q 0f 0s], Ken Knowlton 0.9 [165c 0q 0f 0s], Benoît Minisini 0.9 [45c 0q 0f 0s], Jacob T. Schwartz 0.9 [610c 0q 0f 0s], Anthony James Barr 0.9 [437c 0q 0f 0s], Arthur Whitney 0.9 [535c 0q 0f 0s], Klaus Samelson 0.9 [50c 0q 0f 0s], Christopher Strachey 0.9 [713c 0q 0f 0s], Conor McBride 0.9 [590c 0q 0f 0s], Andrey Yershov 0.8 [142c 0q 0f 0s], Craig Chambers 0.8 [243c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
