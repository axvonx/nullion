# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## tech-business-person

363 candidates; 277 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Andrew Viterbi ⚠ counts said off-by-one | 9 | 1101 | 334 | 1.00 | race | judge (override) | race | — |
| Stephen Wolfram | 10 | 92 | 89 | 0.83 | npe | counts | leak | — |
| Eric Schmidt | 0 | 462 | 556 | 0.80 | npe | counts | npe | — |
| Reed Hastings | 0 | 276 | 456 | 0.80 | npe | counts | npe | — |
| Reid Hoffman | 6 | 85 | 59 | 0.80 | npe | counts | leak | — |
| Sam Altman | 5 | 17 | 71 | 0.68 | npe | counts | npe | — |
| Astro Teller ⚠ counts said npe | 0 | 132 | 48 | 0.62 | race | judge (override) | race | — |
| Gene Amdahl ⚠ counts said npe | 0 | 96 | 61 | 0.61 | race | judge (override) | race | — |
| Chuck Robbins ⚠ counts said npe | 0 | 62 | 93 | 0.61 | race | judge (override) | race | — |
| Danny Hillis ⚠ counts said npe | 0 | 130 | 28 | 0.58 | heisenbug | judge (override) | heisenbug | — |
| Henry Samueli ⚠ counts said npe | 4 | 21 | 15 | 0.58 | race | judge (override) | race | — |
| Eli Harari ⚠ counts said npe | 0 | 79 | 42 | 0.57 | heisenbug | judge (override) | heisenbug | — |
| Akio Morita | 1 | 36 | 13 | 0.51 | leak | counts | race | — |
| Brad Fitzpatrick | 0 | 26 | 51 | 0.51 | leak | counts | race | — |
| Adam Osborne ⚠ counts said leak | 0 | 34 | 36 | 0.50 | heisenbug | judge (override) | heisenbug | — |
| Elon Musk ⚠ counts said leak | 0 | 11 | 29 | 0.41 | off-by-one | judge (override) | off-by-one | — |
| Robert Metcalfe | 0 | 25 | 11 | 0.40 | leak | counts | leak | — |
| Konrad Zuse | 0 | 70 | 3 | 0.40 | leak | counts | race | — |
| Guglielmo Marconi | 0 | 22 | 11 | 0.39 | leak | counts | npe | — |
| Scott Hassan ⚠ counts said leak | 0 | 18 | 12 | 0.39 | heisenbug | judge (override) | heisenbug | — |
| Darl McBride ⚠ counts said leak | 0 | 19 | 8 | 0.36 | heisenbug | judge (override) | heisenbug | — |
| Mark Zuckerberg ⚠ counts said leak | 0 | 14 | 11 | 0.36 | off-by-one | judge (override) | off-by-one | — |
| Ray Kurzweil | 0 | 18 | 7 | 0.35 | leak | counts | leak | — |
| Ashish Vaswani ⚠ counts said leak | 0 | 1 | 59 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| Bill Gates | 0 | 9 | 9 | 0.32 | off-by-one | judge | off-by-one | — |
| Steve Jobs ⚠ counts said race | 0 | 20 | 3 | 0.31 | off-by-one | judge (override) | off-by-one | — |
| Heinz Nixdorf | 1 | 26 | 0 | 0.31 | race | counts | heisenbug | — |
| Sandy Lerner | 0 | 13 | 4 | 0.30 | race | counts | race | — |
| William Shockley | 0 | 7 | 7 | 0.29 | leak | judge | leak | — |
| John McAfee ⚠ counts said race | 0 | 3 | 14 | 0.28 | npe | judge (override) | npe | — |
| Hasso Plattner | 0 | 8 | 3 | 0.25 | race | judge | race | — |
| Sridhar Ramaswamy | 0 | 2 | 9 | 0.24 | heisenbug | judge | heisenbug | — |
| Judith Estrin | 0 | 7 | 2 | 0.22 | heisenbug | judge | heisenbug | — |
| Larry Ellison | 0 | 5 | 3 | 0.22 | leak | judge | leak | — |
| Barry Diller | 0 | 6 | 2 | 0.21 | race | judge | race | — |
| Tony Fadell | 0 | 2 | 6 | 0.21 | leak | judge | leak | — |
| J. Presper Eckert | 0 | 9 | 1 | 0.21 | heisenbug | judge | heisenbug | — |
| John Mauchly | 0 | 12 | 0 | 0.18 | heisenbug | counts | heisenbug | — |
| Ilya Sutskever ⚠ counts said heisenbug | 0 | 0 | 12 | 0.18 | leak | judge (override) | leak | — |
| Gary Burrell | 0 | 5 | 1 | 0.18 | heisenbug | judge | heisenbug | — |
| Lou Gerstner | 0 | 1 | 3 | 0.14 | race | judge | race | — |
| Daniel De Freitas | 0 | 1 | 3 | 0.14 | heisenbug | judge | heisenbug | — |
| Sebastian Thrun | 0 | 6 | 0 | 0.14 | race | judge | race | — |
| Judith Faulkner | 0 | 5 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Steve Ballmer | 0 | 2 | 1 | 0.13 | race | judge | race | — |
| Andrew Anagnost | 0 | 2 | 1 | 0.13 | heisenbug | judge | heisenbug | — |
| Rich Miner | 0 | 2 | 1 | 0.13 | heisenbug | judge | heisenbug | — |
| Sergey Brin | 0 | 1 | 2 | 0.12 | npe | judge | npe | — |
| Shai Agassi | 0 | 1 | 2 | 0.12 | heisenbug | judge | heisenbug | — |
| Andrew Ng | 0 | 0 | 5 | 0.12 | leak | judge | leak | — |
| Noam Shazeer | 0 | 0 | 5 | 0.12 | race | judge | race | — |
| Scott Farquhar | 0 | 0 | 5 | 0.12 | race | judge | race | — |
| Paul Graham | 0 | 4 | 0 | 0.11 | race | judge | race | — |
| Jensen Huang | 0 | 0 | 4 | 0.11 | leak | judge | leak | — |
| Vivek Ranadivé | 0 | 3 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Shuntaro Furukawa | 0 | 3 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Susan Wojcicki | 0 | 3 | 0 | 0.10 | leak | judge | leak | — |
| Jeff Bezos | 0 | 1 | 1 | 0.10 | off-by-one | judge | off-by-one | — |
| Gordon Moore | 0 | 1 | 1 | 0.10 | leak | judge | leak | — |
| Mustafa Suleyman | 0 | 1 | 1 | 0.10 | leak | judge | leak | — |
| Louis Monier | 0 | 1 | 1 | 0.10 | heisenbug | judge | heisenbug | — |
| Wang Xing | 0 | 1 | 1 | 0.10 | race | judge | race | — |
| Frank Wang | 0 | 0 | 3 | 0.10 | race | judge | race | — |
| Andy Bechtolsheim | 0 | 2 | 0 | 0.08 | race | judge | race | — |
| Seymour Cray | 0 | 2 | 0 | 0.08 | race | judge | race | — |
| An Wang | 0 | 2 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Tony Bates | 0 | 2 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Thomas Kurian | 0 | 2 | 0 | 0.08 | race | judge | race | — |
| Andrew Grove | 0 | 2 | 0 | 0.08 | leak | judge | leak | — |
| John L. Hennessy | 0 | 2 | 0 | 0.08 | race | judge | race | — |
| Lee de Forest | 0 | 2 | 0 | 0.08 | race | judge | race | — |
| Vinod Khosla | 0 | 0 | 2 | 0.08 | leak | judge | leak | — |
| Nick Frosst | 0 | 0 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| Colin Huang | 1 | 0 | 0 | 0.07 | race | judge | race | — |
| Satya Nadella | 0 | 1 | 0 | 0.05 | npe | judge | npe | — |
| Pat Gelsinger | 0 | 1 | 0 | 0.05 | leak | judge | leak | — |
| Joel Spolsky | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| Masaru Ibuka | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| John W. Thompson | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Morris Chang | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Jan Koum | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| Marissa Mayer | 0 | 1 | 0 | 0.05 | leak | judge | leak | — |
| Brian Armstrong | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| Bill Joy | 0 | 1 | 0 | 0.05 | leak | judge | leak | — |
| Mitchell Baker | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| Irwin M. Jacobs | 0 | 1 | 0 | 0.05 | race | judge | race | — |
| Ping Fu | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Robert Noyce | 0 | 1 | 0 | 0.05 | leak | judge | leak | — |
| Bob Galvin | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Dean Kamen | 0 | 1 | 0 | 0.05 | leak | judge | leak | — |
| Tang Xiao'ou | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Larry Roberts | 0 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Larry Page | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| Steve Wozniak | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Sehat Sutardja | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Sundar Pichai | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| Min Kao | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Amr Awadallah | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Denis Yarats | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Xu Li | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Gary Wang | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Michael Dell ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Drew Houston ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Paul Allen ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| David Filo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Travis Kalanick ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ren Zhengfei ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Andy Rubin ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Chris Wanstrath ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Diane Greene ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Garrett Camp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gil Shwed ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jonathan I. Schwartz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| N. R. Narayana Murthy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Niklas Zennström ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Paul Otellini ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Scott McNealy ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Stephen Elop ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Azim Premji ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Brian Krzanich ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bob Swan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lip-Bu Tan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Robin Li ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Andi Gutmans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brian McClendon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Enrique Salem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gordon Eubanks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jack Dangermond ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| James Goodnight ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| John Sall ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Joseph J. Allaire ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ken Xie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mark Karpelès ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Michael Cowpland ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Peter Norton ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shiv Nadar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Roshni Nadar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Thomas Siebel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tom Preston-Werner ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zeev Suraski ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Terry Matthews ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Terry Semel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zach Nelson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tien Tzuo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mark B. Templeton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jon Hirschtick ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eren Bali ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reynold Xin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ed Esber ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ralph Ungermann ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shlomo Kramer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rowan Trollope ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vineet Nayar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Greg Brown ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mike McCue ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pavel Baudiš ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amar Bose ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Anthony Wood ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Carl Pei ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cher Wang ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Liu Chuanzhi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yang Yuanqing ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nick Woodman ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Robert Tsao ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rory Read ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Terry Gou ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kevin Rollins ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nobuyuki Idei ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ben Verwaayen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sanjay Jha ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tsai Ming-kai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| James Park ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| William Amelio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cecil Howard Green ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Justin Hotard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ken Olsen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Edson de Castro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dirk Meyer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| William Poduska ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alexis Ohanian ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Arvind Krishna ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dara Khosrowshahi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Enrique Lores ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| George Kurtz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kenichiro Yoshida ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Melanie Perkins ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mike Cannon-Brookes ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pony Ma ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Safra Catz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shantanu Narayen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Andy Jassy ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Marc Benioff ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Jerry Yang ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Brian Chesky ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Joe Gebbia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nathan Blecharczyk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dick Costolo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kevin Systrom ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pierre Omidyar ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Steve Case ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Chad Hurley ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Steve Chen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jawed Karim ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dustin Moskovitz ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Scott Cook ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Leonard Bosack ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Emmett Shear ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Aneel Bhusri ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bob Parsons ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mark Cuban ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Nikesh Arora ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Aidan Gomez ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Llion Jones ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Guillaume Verdon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| George Hotz ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Chris Lattner ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bret Taylor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Brian Acton ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| John Morgridge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| David Bohnett ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mohamed Atalla ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Todd Wagner ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ryan Graves ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dave Goldberg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eric Lefkofsky ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Beny Alagem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lore Harp McGovern ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Romesh Wadhwani ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Naveen Jain ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cliff Kushler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stina Ehrensvärd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ralph Osterhout ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| David Steward ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dennis Woodside ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tim Armstrong ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Salar Kamangar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bill Ready ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Joe Kraus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anthony Levandowski ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chris Urmson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| John Krafcik ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| John Hanke ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Orkut Büyükkökten ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bismarck Lepe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jess Lee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Clara Shih ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oren Etzioni ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Freddie Figgers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anna Patterson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| David Packard ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Charles Geschke ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| John Warnock ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Federico Faggin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ray Dolby ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| William Norris ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jay Last ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jean Hoerni ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Julius Blank ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eugene Kleiner ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Binny Bansal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sachin Bansal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| George Kurian ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jay Chaudhry ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jayshree Ullal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pradeep Sindhu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| B. V. R. Mohan Reddy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ramalinga Raju | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| Subramanian Ramadorai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Naveen S Tewari ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Changpeng Zhao ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Charles Zhang ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ding Lei ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Eric Xu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Haoyuan Li ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jia Yueting ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jihan Wu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lei Jun ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Liu Qiangdong ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Su Hua ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wang Xuan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zhang Yiming ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Zhou Hongyi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zhou Qunfei ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Daniel Zhang ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Charles Chao ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cheng Wei ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| James Liang ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jonathan Lu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Liang Wenfeng ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yan Junjie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yang Zhilin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wang Xiaochuan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Victor Koo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brendan Blumer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ben Delo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nick Molnar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Simon Hackett ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jeremy Howard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Evan Thornley ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rob Malda ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Doug Burgum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ed Iacobucci ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dale Fuller ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Udi Mokady ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paul Cormier ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Joost de Valk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Igor Ashmanov ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lee Kun-hee ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lee Jae-yong ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bernard Marshall Gordon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dan Schulman ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Qasar Younis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jesse Lipson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dean Drako ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jørn Lyseggen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Herman Chinery-Hesse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alexander Asseily ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cor Boonstra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| John Gilmore ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Phillip Ragon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jeri Ellsworth ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alex Algard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Craig Barratt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paul Buchheit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sukhinder Singh Cassidy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jay Martin Tenenbaum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Susan Estrada ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Thomas Secunda ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jonathan Sposato ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tarah Wheeler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aleksandar Mandic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Greg Gianforte ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aron Ain ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Samir Arora ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mike Cassidy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Victor Grinich ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sheldon Roberts ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ravi Kumar Singisetti ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sumit Jain ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deng Zhonghan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Duan Yongping ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jack Ma ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Jason Jiang ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Liu Ruopeng ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yi He ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zhou Yahui ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Peggy Yu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jane Sun ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wang Xingxing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dai Wei ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chen Yidan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Luo Yonghao ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Robin Khuda ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Steve Baxter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arnold Beckman ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Edwin H. Land ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Edward Ginzton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Diane Wang ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Justin Sun ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lin Bin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Micree Zhan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cliff Obrecht ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anthony Eisen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Steve Jobs (counts said race, now off-by-one), Elon Musk (counts said leak, now off-by-one), Darl McBride (counts said leak, now heisenbug), Eli Harari (counts said npe, now heisenbug), Adam Osborne (counts said leak, now heisenbug), Gene Amdahl (counts said npe, now race), Danny Hillis (counts said npe, now heisenbug), Chuck Robbins (counts said npe, now race), John McAfee (counts said race, now npe), Mark Zuckerberg (counts said leak, now off-by-one), Ilya Sutskever (counts said heisenbug, now leak), Ashish Vaswani (counts said leak, now heisenbug), Henry Samueli (counts said npe, now race), Scott Hassan (counts said leak, now heisenbug), Andrew Viterbi (counts said off-by-one, now race), Astro Teller (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 08:39 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/tech-business-person.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Ramalinga Raju; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/tech-business-person.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 398, pass B kept 378 of 4595 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted |
| head recall | PASS | head 34/41 well-known probe answers playable (83%, bar 80% for claude-sonnet-5-5); all depths 52/77 (68%); 0 Inbox-only, 25 added to the Inbox; misses: Evan Spiegel, Dan Bricklin, Mitch Kapor, Gary Kildall, Philippe Kahn, Clive Sinclair, Bill Hewlett, Jack Tramiel, Jerry Sanders, Charles Sporck, Jim Barksdale, Brewster Kahle ... (design/recall/tech-business-person-probe.md) |
| link coverage | PASS | 310/355 answers have an article (310 found now) (87%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 355 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 21 | 21 |
| Memory leak | 39 | 39 |
| Race condition | 104 | 104 |
| Heisenbug | 185 | 185 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 39.

Source gaps (report only, adopting a source is the owner's call): 25 listed answers the bank lacks; 14 proposed sources exist (design/source-audit/tech-business-person.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Ramalinga Raju**: cautionary: He confessed in January 2009 to faking over $1 billion of cash on Satyam's books, India's largest corporate fraud, dubbed 'India's Enron'.
- **Works on my machine: none**: People categories get none: naming a founder or CEO shows knowledge, not a clever move, and even Peter Norton or John McAfee are sincere answers for a tech-literate player.

Contenders:

- Bit Flip: Adam Osborne: cautionary: His Osborne 1 (1981) was the first commercially successful portable computer, and his company went bankrupt in 1983 after he announced successor models too early, giving the term 'Osborne effect'.
- Bit Flip: Darl McBride: other: As SCO's CEO he led the 2003 lawsuit against IBM claiming Linux contained stolen Unix code; SCO lost the key ruling that Novell owned the Unix copyrights and filed for bankruptcy in 2007.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## tech-business-person
_Name a tech company founder or CEO_

Works on my machine:
- [ ] Steve Wozniak
- [ ] Paul Allen
- [ ] Steve Ballmer
- [ ] Eric Schmidt
- [ ] John McAfee
- [ ] Jan Koum
- [ ] Peter Norton
- [ ] Alexis Ohanian
- [ ] Jerry Yang
- [ ] Dustin Moskovitz
- [ ] Ken Olsen
- [ ] Robert Noyce
- [ ] Ren Zhengfei
- [ ] Gordon Moore
- [ ] other: 

Bit Flip:
- [ ] Heinz Nixdorf
- [ ] An Wang
- [ ] Konrad Zuse
- [ ] Zeev Suraski
- [ ] Peter Norton
- [ ] Shuntaro Furukawa
- [ ] Cher Wang
- [ ] Yang Yuanqing
- [ ] Mohamed Atalla
- [ ] Lore Harp McGovern
- [ ] Ralph Osterhout
- [ ] Stina Ehrensvärd
- [ ] Mohamed M. Atalla
- [ ] Julius Blank
- [ ] Jean Hoerni
- [ ] Ramalinga Raju
- [ ] Wang Xuan
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 0 |
| filter | done | 124 |
| compare | done | 0 |
| escalate | done | 53 |
| merge | done | 29 |
| aliases | done | 112 |
| recall | done | 97 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 3 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 14:57 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (26): Barry Diller, Jason Jiang, Dai Wei, Arnold Beckman, Edwin H. Land, Evan Spiegel, Dan Bricklin, Mitch Kapor, Gary Kildall, Philippe Kahn, Clive Sinclair, Bill Hewlett, Jack Tramiel, Jerry Sanders, Charles Sporck, Jim Barksdale, Brewster Kahle, Meg Whitman, John Sculley, Carly Fiorina, Gil Amelio, John Akers, Eckhard Pfeiffer, Lee Byung-chul, Stan Shih, Ken Kutaragi.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/tech-business-person.md: 1.
- Left for you in the Inbox: 12 (12 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:28 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (69): Lee Jae-yong, Susan Estrada, Tarah Wheeler, Astro Teller, Guglielmo Marconi, Sumit Jain, Lee de Forest, Edward Ginzton, Tim Sweeney, Satoru Iwata, Trip Hawkins, Hiroshi Yamauchi, Aaron Levie, Alan Sugar, Alexandr Wang, Amnon Shashua, Anthony Tan, Aravind Srinivas, Arkady Volozh, Arthur Mensch, Avishai Abrahami, Barry Lam, C. C. Wei, Clément Delangue, Cristiano Amon, Daniel Ek, Daniela Amodei, Dario Amodei, Demis Hassabis, Dietmar Hopp, Dov Moran, Dylan Field, Eric Yuan, Eugene Kaspersky, Forrest Li, Ginni Rometty, Hector Ruiz, Henry Nicholas, Hermann Hauser, Hock Tan, Jim Balsillie, John Chambers, John Collison, Jonney Shih, Jorma Ollila, Kazuo Hirai, Kazuo Inamori, Kim Beom-su, Konosuke Matsushita, Koo In-hwoi, Lee Hae-jin, Marcos Galperin, Mark Hurd, Matthew Prince, Mike Lazaridis, Nadiem Makarim, Olugbenga Agboola, Patrick Collison, Pavel Durov, Rod Canion, Sam Palmisano, Sim Wong Hoo, Stewart Butterfield, T. J. Rodgers, Thomas J. Watson Jr., Tobi Lütke, Tokuji Hayakawa, Wilfred Corrigan, Xavier Niel.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/tech-business-person.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 13:16 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): Guillermo Rauch, David Heinemeier Hansson, Eben Upton, Palmer Luckey.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/tech-business-person.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
