# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: cryptography, cryptographer, cipher, cryptanalysis, codebreaker.

## cryptographer

326 candidates; 265 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Claude Shannon | 0 | 50 | 94 | 0.80 | npe | counts | npe | — |
| Martin Hellman | 0 | 40 | 113 | 0.80 | npe | counts | leak | — |
| Whitfield Diffie | 0 | 29 | 100 | 0.77 | npe | counts | off-by-one | — |
| Robert McEliece ⚠ counts said npe | 0 | 36 | 62 | 0.75 | race | judge (override) | race | — |
| Horst Feistel | 0 | 164 | 48 | 0.74 | npe | counts | leak | — |
| Ralph Merkle | 4 | 18 | 75 | 0.70 | npe | counts | leak | — |
| Adi Shamir | 0 | 17 | 55 | 0.66 | npe | counts | npe | — |
| Taher Elgamal ⚠ counts said npe | 0 | 23 | 35 | 0.66 | race | judge (override) | race | — |
| Blaise de Vigenère | 0 | 33 | 14 | 0.62 | npe | counts | npe | — |
| Alan Turing | 0 | 13 | 24 | 0.57 | npe | counts | off-by-one | — |
| Ron Rivest ⚠ counts said leak | 0 | 9 | 22 | 0.52 | off-by-one | judge (override) | off-by-one | — |
| Pascal Paillier ⚠ counts said leak | 0 | 4 | 20 | 0.44 | heisenbug | judge (override) | heisenbug | — |
| Gilbert Vernam | 0 | 8 | 8 | 0.43 | leak | judge | leak | — |
| Shafi Goldwasser | 0 | 4 | 17 | 0.43 | leak | counts | race | — |
| Daniel J. Bernstein | 1 | 3 | 12 | 0.37 | leak | counts | leak | — |
| Neal Koblitz | 0 | 5 | 6 | 0.36 | race | judge | race | — |
| Don Coppersmith | 0 | 8 | 2 | 0.33 | race | judge | race | — |
| Claus P. Schnorr | 0 | 1 | 15 | 0.32 | race | counts | race | — |
| Silvio Micali | 0 | 2 | 8 | 0.31 | race | judge | race | — |
| Leonard Adleman | 0 | 1 | 13 | 0.31 | race | counts | leak | — |
| Boris Hagelin | 0 | 12 | 0 | 0.28 | race | counts | leak | — |
| Jean-Jacques Quisquater | 0 | 3 | 2 | 0.25 | heisenbug | judge | heisenbug | — |
| Marian Rejewski | 0 | 3 | 1 | 0.21 | leak | judge | leak | — |
| Phillip Rogaway | 0 | 0 | 8 | 0.19 | heisenbug | judge | heisenbug | — |
| Bruce Schneier | 0 | 2 | 1 | 0.18 | npe | judge | npe | — |
| Giovan Battista Bellaso | 0 | 4 | 0 | 0.17 | bitflip | pin | heisenbug | — |
| Friedrich Kasiski | 0 | 1 | 2 | 0.17 | leak | judge | leak | — |
| Auguste Kerckhoffs | 0 | 0 | 5 | 0.16 | leak | judge | leak | — |
| Satoshi Nakamoto | 0 | 0 | 5 | 0.16 | off-by-one | judge | off-by-one | — |
| Johannes Trithemius | 0 | 3 | 0 | 0.15 | race | judge | race | — |
| Henryk Zygalski | 0 | 1 | 1 | 0.14 | leak | judge | leak | — |
| Max Newman | 0 | 1 | 1 | 0.14 | race | judge | race | — |
| Oded Goldreich | 0 | 1 | 1 | 0.14 | heisenbug | judge | heisenbug | — |
| Vincent Rijmen | 0 | 1 | 1 | 0.14 | race | judge | race | — |
| Arne Beurling | 0 | 2 | 0 | 0.12 | race | judge | race | — |
| Charles Wheatstone | 0 | 2 | 0 | 0.12 | leak | judge | leak | — |
| Edward Hebern | 0 | 2 | 0 | 0.12 | race | judge | race | — |
| David Chaum | 0 | 0 | 2 | 0.10 | leak | judge | leak | — |
| Joan Daemen | 0 | 0 | 2 | 0.10 | race | judge | race | — |
| Paul Carl Kocher | 0 | 0 | 2 | 0.10 | race | judge | race | — |
| Serge Vaudenay | 0 | 0 | 2 | 0.10 | heisenbug | judge | heisenbug | — |
| Victor S. Miller | 0 | 0 | 2 | 0.10 | heisenbug | judge | heisenbug | — |
| Abraham Sinkov | 0 | 1 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Antoine Joux | 0 | 1 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Cicco Simonetta | 0 | 1 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Emily Anderson | 0 | 1 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| François Viète | 0 | 1 | 0 | 0.07 | race | judge | race | — |
| Fredrik Gripenstierna | 0 | 1 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Jonathan Katz | 0 | 1 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Leo Marks | 0 | 1 | 0 | 0.07 | race | judge | race | — |
| Leon Battista Alberti | 0 | 1 | 0 | 0.07 | leak | judge | leak | — |
| Moti Yung | 0 | 1 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Paulo S. L. M. Barreto | 0 | 1 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Ueli Maurer | 0 | 1 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Wilhelm Fenner | 0 | 1 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Yehuda Lindell | 0 | 1 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Yvo G. Desmedt | 0 | 1 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Étienne Bazeries | 0 | 1 | 0 | 0.07 | race | judge | race | — |
| Carlisle Adams | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Daniel Bleichenbacher | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Gilles Brassard | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| Hans Dobbertin | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Jerzy Różycki | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| Stafford Tavares | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Vanessa Teague | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Abel Tassin d'Alonne ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Abramo Colorni ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aggelos Kiayias ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Agnes Meyer Driscoll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ahto Buldas ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Al-Khalil ibn Ahmad al-Farahidi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Al-Kindi ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Al-Qalqashandi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alastair Denniston ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Alessandro Chiesa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alex Biryukov ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alfred Menezes ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Aline Gouget ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alva B. Lasswell ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amit Sahai ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amos Fiat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Andrew Odlyzko ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Andrew Yao ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ann Z. Caracristi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anna Lysyanskaya ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anne Canteaut ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arjen Lenstra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arnold Lynch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arthur Levenson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arthur Scherbius ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Arthur Unger ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arvid Gerhard Damm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Atefeh Mashatan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atsuko Miyaji ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Augustus II of Brunswick ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Avinash Kak ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bart Preneel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bernard Willson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brent Waters ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Burt Kaliski ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Charles Barbier ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Charles Rackoff ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chris Hall ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Claude Crépeau ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Clifford Cocks ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Colin Percival ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Conel Hugh O'Donel Alexander ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dan Boneh ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Dan Shumow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| David A. Wagner ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| David Naccache ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| David Pointcheval ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| David Wheeler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dilly Knox ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Donald Michie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Doug Stinson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Edward H. Deets ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Edward Scheidt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Edward Travis ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Edward Willes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eike Kiltz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elette Boyle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eli Ben-Sasson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eli Biham ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Elisabeth Oswald ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elizebeth Smith Friedman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eran Tromer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Erich Hüttenhain ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ernst Witt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fay King Imhoff ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ferdinand Voegele ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Franciszek Pokorny ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Frank A. Stevenson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Frank Adcock ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Frank Miller ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Frank Rowlett ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fred Piper ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fritz Menzer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Félix Delastelle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Genevieve Grotjan Feinstein ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Georg Hamel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| George B. Purdy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| George Blakley ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| George Lasry ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| George Scovell ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Georges Painvin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gerhard Frey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Giambattista della Porta ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gilles Van Assche ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Giovanni Soro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gisbert Hasenjaeger ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gregory G. Rose ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Guang Gong ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gustavus Simmons ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gwido Langer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hans Rohrbach ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Heinz Bonatz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Helen Fouché Gaines ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Herbert Yardley ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hermann Pokorny ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hideki Imai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Howard Heys ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hugh Foss ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hugo Krawczyk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| I. J. Good ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ian Goldberg ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ibn Adlan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ibn al-Durayhim ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ibn Wahshiyya ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ivan Damgård ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jacques Stern ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| James Gillogly ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| James H. Ellis ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| James Massey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jan Graliński ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jan Kowalewski ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jennifer Seberry ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jens Groth ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Joan Clarke ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| John Adye ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| John Black ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| John Kelsey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| John Tiltman ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| John Wallis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| John Wilkins ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jon Callas ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Josef Pieprzyk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Joseph Finnegan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Joseph Mauborgne ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Joseph Rochefort ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Josh Cooper ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Julia Wetzel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kaisa Nyberg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kazimierz Gaca ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kenny Paterson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kevin McCurley ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lambros D. Callimahos ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Landon Curt Noll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lars Knudsen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Laura Holmes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Laurance Safford ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lawrence C. Washington ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lawrie Brown ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Len Sassaman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Leo Rosen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Leslie Yoxall ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lilya Budaghyan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Luigi Sacco ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mabel Dymond Peel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mahlon E. Doyle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Malcolm J. Williamson ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Manuel Blum ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Marc Stevens ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Markus Jakobsson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Matt Blaze ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Matt Robshaw ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Matthew D. Green ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Matthew K. Franklin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Melissa Chase ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Meredith Gardner ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Michael Luby ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Michael O. Rabin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Michele Mosca ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mihir Bellare ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mitsuru Matsui ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mohamed M. Atalla ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Moni Naor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nicko van Someren ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nicolas Courtois ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nadia Heninger ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Niels Ferguson ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Niels Provos ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nigel de Grey ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nigel Smart ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nikita Borisov ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oded Regev ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oliver Strachey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Orr Dunkelman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Otto Buggisch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Otto Leiberich ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pamela Pigeon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Patricia Bartley ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paul van Oorschot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paulo Pancatuccio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Peter Gutmann ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Peter Landrock ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Peter Marychurch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Peter Novopashenny ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Phil Zimmermann ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Philibert Babou ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Philips of Marnix, Lord of Saint-Aldegonde ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pil Joong Lee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Piotr Smoleński ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pirrho Musefili ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rafael Pass ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rafail Ostrovsky ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Raphael Sobiehrd-Mnishovsky ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reihaneh Safavi-Naini ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Richard Schroeppel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ronald Cramer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rosario Candela ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ross J. Anderson ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rozanne Colchester ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rudolf Bailovic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Scott Vanstone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sean Murphy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shai Halevi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shaun Wylie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shimon Even ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Solomon Kullback ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sonja Morawetz Sinclair ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Souradyuti Paul ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stefan Lucks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Subhash Kak ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tal Rabin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tanja Lange ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tex Biard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Thomas Jakobsen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Thomas Phelippes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tom Berson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Uriel Feige ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Victor Shoup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vinod Vaikuntanathan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Virginia Dare Aderholdt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vlastimil Klíma ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| W. T. Tutte ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Walter Fricke ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Walter Tuchman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wang Xiaoyun ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Werner Koch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wilhelm Tranow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| William Coffee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| William F. Friedman ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| William Montgomery ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XiaoFeng Wang ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xuejia Lai ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yael Tauman Kalai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yongge Wang ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yuliang Zheng ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Çetin Kaya Koç ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Éric Brier ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Donald Davies ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Robert Morris ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Henri Braquenié ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Maksymilian Ciężki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ludomir Danilewicz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jean Argles ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| David Shulman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Richard Leibler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Helen Nibouar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| John Somers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jérôme Pasquier ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Leonard Hooper ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Margaret Crosby ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Melvin Currie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Michael Wood ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Danny Dolev ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Giovanni Fontana ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alec Naylor Dakin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Frank W. Lewis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Consuelo Milner ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Betty Webb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Karl Stein ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gottfried Köthe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wolfgang Franz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Georg Aumann ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Pascal Paillier (counts said leak, now heisenbug), Robert McEliece (counts said npe, now race), Ron Rivest (counts said leak, now off-by-one), Taher Elgamal (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

19/20 sampled answers are members (95%); 18/20 also have an acceptable tier. Not members: Arthur Unger (Listed in the category, but I am unsure the Arthur Unger article is a cryptographer with notable cipher work (he's a TV critic/writer known for crosswords/puzzles); can't confirm, so false.).

## Pipeline report

Generated 2026-12-06 09:41 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/cryptographer.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Giovan Battista Bellaso; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/cryptographer.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 306, pass B kept 326 of 636 harvested lines |
| obvious coverage | PASS | 29/29 obvious answers accepted |
| head recall | PASS | head 29/32 well-known probe answers playable (91%, bar 80% for claude-sonnet-5-5); all depths 65/73 (89%); 0 Inbox-only, 8 added to the Inbox; misses: Jean-Philippe Aumasson, Craig Gentry, Mavis Batey, Adam Back, Wei Dai, Trevor Perrin, Nicolas van Saberhagen, Lester Hill (design/recall/cryptographer-probe.md) |
| link coverage | PASS | 300/311 answers have an article (300 found now) (96%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 18/20 with acceptable tier |
| answer count | PASS | 311 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 15 | 15 |
| Memory leak | 17 | 17 |
| Race condition | 73 | 73 |
| Heisenbug | 203 | 203 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 27.

Source gaps (report only, adopting a source is the owner's call): 8 listed answers the bank lacks; 11 proposed sources exist (design/source-audit/cryptographer.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Giovan Battista Bellaso**: other: He invented in 1553 the cipher now called the Vigenère cipher, which was misattributed to Blaise de Vigenère in the 19th century.
- **Works on my machine: none**: People category: naming a person shows knowledge, not a clever move. Nakamoto, Vigenère, Zimmermann and Shannon are answers an ordinary tech-literate player gives sincerely, so none passes the sincere-answer test.

Contenders:

- Bit Flip: Frank Miller: first: Sacramento banker Frank Miller described the one-time pad in an 1882 telegraph codebook, 35 years before Vernam and Mauborgne; Steven Bellovin rediscovered this in 2011.
- Bit Flip: Clifford Cocks: first: Cocks devised an equivalent of RSA at GCHQ in 1973, four years before Rivest, Shamir and Adleman, but it stayed classified until 1997.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## cryptographer
_Name a cryptographer_

Works on my machine:
- [ ] Satoshi Nakamoto
- [ ] Blaise de Vigenère
- [ ] Phil Zimmermann
- [ ] Claude Shannon
- [ ] other: 

Bit Flip:
- [ ] Landon Curt Noll
- [ ] Genevieve Grotjan Feinstein
- [ ] Ibn al-Durayhim
- [ ] Tex Biard
- [ ] Giovan Battista Bellaso
- [ ] Virginia Dare Aderholdt
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 0 |
| filter | done | 90 |
| compare | done | 0 |
| escalate | done | 22 |
| merge | done | 25 |
| aliases | done | 78 |
| recall | done | 80 |
| links | done | 0 |
| precision | done | 10 |
| search | done | 3 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:04 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (19): David Shulman, Richard Leibler, Margaret Crosby, Alec Naylor Dakin, Frank W. Lewis, Consuelo Milner, Betty Webb, Karl Stein, Gottfried Köthe, Wolfgang Franz, Georg Aumann, Jean-Philippe Aumasson, Craig Gentry, Mavis Batey, Adam Back, Wei Dai, Trevor Perrin, Nicolas van Saberhagen, Lester S. Hill.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/cryptographer.md: 0.
- Left for you in the Inbox: 8 (8 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 07:48 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (58): Helen Nibouar, John Somers, Jérôme Pasquier, Leonard Hooper, Melvin Currie, Michael Wood, Danny Dolev, Adam Langley, Andreas Hülsing, Angeline Nanni, Antoine Rossignol, Antoni Palluth, Ariel Gabizon, Benedikt Bünz, Chris Peikert, Christian Rechberger, Christoph Dobraunig, Daira-Emma Hopwood, Damien Stehlé, David Rees, Ernst Fetterlein, Filippo Valsorda, Florian Mendel, Gene Grabeel, Guido Bertoni, Ibn Dunainir, Jacques Patarin, Jason Donenfeld, Jeffrey Hoffstein, Jerry Roberts, Jill Pipher, John Herivel, Joppe Bos, Keith Batey, Luca De Feo, Léo Ducas, Madars Virza, Margaret Rock, Maria Eichlseder, Martin Hell, Martin Schläffer, Mary Maller, Michaël Peeters, Mike Hamburg, Peter Hilton, Peter Schwabe, Reino Hallamaa, Rolf Noskwith, Samuel Neves, Sean Bowe, Thomas Dyer, Thomas Pornin, Thomas Prest, Vadim Lyubashevsky, Wilma Davis, Wouter Castryck, Yves Gyldén, Zac Williamson.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cryptographer.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
