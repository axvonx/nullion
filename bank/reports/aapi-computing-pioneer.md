# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## aapi-computing-pioneer

107 candidates; 64 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Raj Jain | 0 | 6 | 1 | 0.57 | race | judge | race | — |
| Sanjeev Arora | 0 | 1 | 3 | 0.52 | race | judge | race | — |
| Umesh Vazirani | 0 | 2 | 1 | 0.45 | race | judge | race | — |
| Jensen Huang | 0 | 0 | 4 | 0.40 | off-by-one | judge | off-by-one | — |
| Andrew Ng | 0 | 0 | 5 | 0.40 | off-by-one | judge | off-by-one | — |
| Raj Reddy | 0 | 4 | 0 | 0.40 | race | judge | race | — |
| Prabhakar Raghavan | 0 | 4 | 0 | 0.40 | race | judge | race | — |
| Thomas Kailath | 0 | 4 | 0 | 0.40 | race | judge | race | — |
| King-Sun Fu | 0 | 4 | 0 | 0.40 | heisenbug | judge | heisenbug | — |
| Andrew Yao | 0 | 0 | 4 | 0.40 | race | judge | race | — |
| Peter Chen | 1 | 1 | 0 | 0.37 | race | judge | race | — |
| C. Mohan | 1 | 1 | 0 | 0.37 | race | judge | race | — |
| V. S. Subrahmanian | 0 | 3 | 0 | 0.34 | heisenbug | judge | heisenbug | — |
| Fei-Fei Li | 0 | 2 | 0 | 0.27 | heisenbug | judge | heisenbug | — |
| Rajeev Motwani | 0 | 2 | 0 | 0.27 | race | judge | race | — |
| Surajit Chaudhuri | 0 | 2 | 0 | 0.27 | race | judge | race | — |
| Madhu Sudan | 0 | 0 | 2 | 0.27 | race | judge | race | — |
| Chittoor V. Ramamoorthy | 0 | 2 | 0 | 0.27 | race | judge | race | — |
| Vijay Kumar | 0 | 2 | 0 | 0.27 | heisenbug | judge | heisenbug | — |
| Amit Sheth | 0 | 2 | 0 | 0.27 | race | judge | race | — |
| Theodore Ts'o ⚠ counts said heisenbug | 21 | 0 | 0 | 0.20 | npe | judge (override) | npe | — |
| H. T. Kung | 1 | 0 | 0 | 0.20 | race | judge | race | — |
| Satya Nadella | 0 | 1 | 0 | 0.17 | off-by-one | judge | off-by-one | — |
| Shankar Sastry | 0 | 1 | 0 | 0.17 | race | judge | race | — |
| Santosh Vempala | 0 | 1 | 0 | 0.17 | race | judge | race | — |
| Leon O. Chua | 0 | 1 | 0 | 0.17 | race | judge | race | — |
| Lixia Zhang | 0 | 1 | 0 | 0.17 | race | judge | race | — |
| Yoky Matsuoka | 0 | 1 | 0 | 0.17 | leak | judge | leak | — |
| Kai Li | 0 | 0 | 1 | 0.17 | race | judge | race | — |
| Kai-Fu Lee | 0 | 1 | 0 | 0.17 | npe | judge | npe | — |
| Nasir Ahmed | 0 | 0 | 1 | 0.17 | bitflip | pin | race | — |
| Lov Grover | 0 | 1 | 0 | 0.17 | race | judge | race | — |
| Jiawei Han | 0 | 1 | 0 | 0.17 | race | judge | race | — |
| Jitendra Malik | 0 | 0 | 1 | 0.17 | race | judge | race | — |
| Ding-Zhu Du | 0 | 1 | 0 | 0.17 | heisenbug | judge | heisenbug | — |
| T. C. Hu | 0 | 1 | 0 | 0.17 | heisenbug | judge | heisenbug | — |
| Paul Tseng | 0 | 0 | 1 | 0.17 | heisenbug | judge | heisenbug | — |
| Rohit Khare | 0 | 1 | 0 | 0.17 | heisenbug | judge | heisenbug | — |
| Srini Devadas | 0 | 1 | 0 | 0.17 | race | judge | race | — |
| Yinyu Ye | 0 | 1 | 0 | 0.17 | heisenbug | judge | heisenbug | — |
| Sujata Banerjee | 0 | 0 | 1 | 0.17 | heisenbug | judge | heisenbug | — |
| Amar Gupta | 0 | 1 | 0 | 0.17 | heisenbug | judge | heisenbug | — |
| Vijay S. Pande | 0 | 1 | 0 | 0.17 | race | judge | race | — |
| Jerry Yang ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Steve Chen ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Amit Singhal ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Shantanu Narayen ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sabeer Bhatia ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Vinod Khosla ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Feng-hsiung Hsu ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Tsutomu Shimomura | 0 | 0 | 0 | 0.00 | womm | pin | npe | — |
| Vinod Dham ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Jayshree Ullal ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Vivek Ranadivé ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Naveen Jain ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ming Hsieh ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pradeep Khosla ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dharmendra Modha ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Thomas Huang ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Krishna Bharat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sartaj Sahni ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Victor Zue ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wen-mei Hwu ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Isaac Chuang ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sanjay Ghemawat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Narendra Karmarkar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Philip S. Yu ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jay Chaudhry ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Romesh Wadhwani ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Yishan Wong ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tien Tzuo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Aneel Bhusri ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Alexandr Wang ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Scott Wu ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Jyoti Bansal ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Muneeb Ali ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ravindra K. Ahuja ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arun Netravali ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ashok Agrawala ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ashwin Ram ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Avinash Kak ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bhubaneswar Mishra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Der-Tsai Lee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dennis Hong ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| George Varghese ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Thomas Anantharaman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Keshab K. Parhi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Keshav K Pingali ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ming C. Lin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quoc V. Le ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Radhika Nagpal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Syed Jafar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tin Kam Ho ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vijay Vazirani ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wenliang Du ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Xuedong Huang ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shwetak Patel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jason Cong ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ponnuswamy Sadayappan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Prabhat Mishra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ashutosh Saxena ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amit Sahai ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chin-Hui Lee ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Victor Bahl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Subhash Kak ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tracy Chou ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ken Xie ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Theodore Ts'o (counts said heisenbug, now npe)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## aapi-computing-pioneer
_Name an Asian American or Pacific Islander computing pioneer_

Works on my machine:
- [ ] Sanjay Ghemawat
- [ ] Feng-hsiung Hsu
- [ ] Narendra Karmarkar
- [ ] Tsutomu Shimomura
- [ ] Theodore Ts'o
- [ ] other: 

Bit Flip:
- [ ] Nasir Ahmed (engineer)
- [ ] Lov Grover
- [ ] Tsutomu Shimomura
- [ ] Leon O. Chua
- [ ] Lixia Zhang
- [ ] Peter Chen
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 0 |
| harvest | done | 0 |
| filter | done | 34 |
| compare | done | 0 |
| escalate | done | 79 |
| merge | done | 10 |
| aliases | done | 43 |
| recall | failed | 65 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 23:06 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (15): Romesh Wadhwani, Alexandr Wang, Scott Wu, Radhika Nagpal, Rohit Khare, Subhash Kak, Chenming Hu, Dawon Kahng, Arvind Krishna, Pradeep Sindhu, Ajay Bhatt, Mahadev Satyanarayanan, Mung Chiang, Anima Anandkumar, Rama Chellappa.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/aapi-computing-pioneer.md: 0.
- Left for you in the Inbox: 10 (10 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-01 03:11 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/aapi-computing-pioneer.md: 0.
- Left for you in the Inbox: 14 (14 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 04:37 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): Hock Tan, Sehat Sutardja, Weili Dai, Eric Yuan.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/aapi-computing-pioneer.md: 0.
- Left for you in the Inbox: 14 (14 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:12 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (13): Charles B. Wang, Frances Yao, Francisco D'Souza, John S. Chen, Leon Chua, Lip-Bu Tan, Neal Mohan, Padmasree Warrior, Ping Fu, Steve Sanghi, Teresa H. Meng, Niniane Wang, Subrah Iyar.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/aapi-computing-pioneer.md: 30.
- Left for you in the Inbox: 39 (39 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:27 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/aapi-computing-pioneer.md: 0.
- Left for you in the Inbox: 39 (39 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:31 UTC (Sonnet; precision check 8/8)

- Accepted into their suggested tiers as (auto), no source names them (8): C. Mohan, Yinyu Ye, Harry Shum, Anant Agarwal, Anirudh Devgan, Bobby Murphy, Charles Wang, Gurtej Sandhu.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/aapi-computing-pioneer.md: 3.
- Left for you in the Inbox: 35 (35 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:52 UTC (Sonnet; its 35 unsure to Opus, which answered 32; precision check 5/10, second sample 5/8; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): Subbarao Kambhampati (Real AI researcher (Arizona State, AAAI president), but there is no source line and I'm unsure Wikipedia classifies him as Asian American.); Ravi Sandhu (Real computer security researcher (RBAC, UTSA), but there is no source line and I'm unsure of the Asian American classification; unsure so rejected.); Divya Narendra (American businessman and co-founder of ConnectU, known for the Facebook lawsuit; notability is business and legal, not documented computing work, and the evidence shows no Asian American classification.); Prabhat Mishra (Prabhat Mishra is an Indian-American computer science professor (University of Florida), but I'm not sure he is classified as Asian American on Wikipedia; unsure, so rejected.); Guy Kawasaki (Japanese American, but notable as an Apple evangelist and marketer, venture capitalist and author rather than for documented computing work of his own; borderline, rejected.); Syed Jafar (The article is probably the wireless/information-theory EE professor, whose computing notability and AAPI classification on Wikipedia are doubtful. I am unsure, so false.); Baiju Bhatt (Listed as Asian American, but he is known as a co-founder of Robinhood, a brokerage fintech company. His notability is financial rather than computing, so it is out of scope.); Crystal Lee (The name is on a Taiwanese Americans list, but I cannot confirm that this Crystal Lee is a computing pioneer. I am unsure, so false.))

- Accepted into their suggested tiers as (auto), no source names them (10): Dennis Hong, Ashutosh Saxena, Amar Gupta, Rakesh Agrawal, Ramesh Govindan, Apoorva Mehta, Jianlin Cheng, Sebastian Seung, Thomas Zacharia, Yuanyuan Zhou.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/aapi-computing-pioneer.md: 14.
- Left for you in the Inbox: 11 (11 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:10 UTC (Sonnet; its 5 unsure to Opus, which answered 3; precision check 9/9)

- Accepted into their suggested tiers as (auto), no source names them (9): Anand Rajaraman, Chih-Tang Sah, Dado Banatao, Gururaj Deshpande, Kanwal Rekhi, Min Kao, Shang-Hua Teng, Simon Sze, Suhas Patil.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/aapi-computing-pioneer.md: 1.
- Left for you in the Inbox: 13 (13 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:00 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Jawed Karim.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/aapi-computing-pioneer.md: 1.
- Left for you in the Inbox: 13 (13 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 01:12 UTC (Sonnet; its 19 unsure to Opus, which answered 15; precision check 9/10; flagged (stayed in the Inbox): Jenova Chen (Chinese-born game designer (thatgamecompany) in the video game categories, but his notability is game design rather than computing pioneering. Wikipedia lists him as a video game designer, not as a computing figure.))

- Accepted into their suggested tiers as (auto), no source names them (10): Baiju Bhatt, Dawn Song, Jeannette Wing, Justin Kan, Kevin Lin, Percy Liang, Raja Koduri, Shree Nayar, Subhash Khot, Tsu-Jae King Liu.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/aapi-computing-pioneer.md: 9.
- Left for you in the Inbox: 17 (17 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:15 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/aapi-computing-pioneer.md: 8.
- Left for you in the Inbox: 9 (9 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## aapi-computing-pioneer
_Name an Asian American or Pacific Islander computing pioneer_

Works on my machine:
- [ ] Sanjay Ghemawat
- [ ] Feng-hsiung Hsu
- [ ] Narendra Karmarkar
- [ ] Tsutomu Shimomura
- [ ] Theodore Ts'o
- [ ] other: 

Bit Flip:
- [ ] Nasir Ahmed (engineer)
- [ ] Lov Grover
- [ ] Tsutomu Shimomura
- [ ] Leon O. Chua
- [ ] Lixia Zhang
- [ ] Peter Chen
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 0 |
| harvest | done | 0 |
| filter | done | 34 |
| compare | done | 0 |
| escalate | done | 79 |
| merge | done | 10 |
| aliases | done | 17 |
| recall | failed | 65 |
| links | done | 0 |
| precision | pending |  |
| search | failed | 0 |
| report | pending |  |

## aapi-computing-pioneer
_Name an Asian American or Pacific Islander computing pioneer_

Works on my machine:
- [ ] Sanjay Ghemawat
- [ ] Feng-hsiung Hsu
- [ ] Narendra Karmarkar
- [ ] Tsutomu Shimomura
- [ ] Theodore Ts'o
- [ ] other: 

Bit Flip:
- [ ] Nasir Ahmed (engineer)
- [ ] Lov Grover
- [ ] Tsutomu Shimomura
- [ ] Leon O. Chua
- [ ] Lixia Zhang
- [ ] Peter Chen
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 0 |
| harvest | done | 0 |
| filter | done | 34 |
| compare | done | 0 |
| escalate | done | 79 |
| merge | done | 10 |
| aliases | done | 17 |
| recall | done | 7 |
| links | done | 0 |
| precision | done | 18 |
| search | failed | 0 |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 16/20 also have an acceptable tier. Not members: Mung Chiang (No source line names him; kept from memory. Wikipedia AAPI classification is unverified, so membership is not established. Networking-optimization work fits race, not heisenbug.).

## Pipeline report

Generated 2026-11-30 23:07 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- Bit Flip / Works on my machine are PRELIMINARY (Nasir Ahmed; Tsutomu Shimomura): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 105, pass B kept 48 of 305 harvested lines |
| obvious coverage | PASS | 20/20 obvious answers accepted |
| head recall | PASS | head 29/32 common and mid probe answers playable (91%); all depths 34/41 (83%); 3 Inbox-only, 4 added to the Inbox; misses: Rakesh Agrawal, Subbarao Kambhampati, Ming-Hsuan Yang, Chih-Tang Sun, Ramesh Govindan, Ravi Sandhu, Shih-Fu Chang (design/recall/aapi-computing-pioneer-probe.md) |
| link coverage | WARN | 5/115 answers have an article (0 found now) (4%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 16/20 with acceptable tier |
| answer count | PASS | 115 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 11 | 11 |
| Memory leak | 20 | 20 |
| Race condition | 48 | 48 |
| Heisenbug | 28 | 28 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 14.

Source gaps (report only, adopting a source is the owner's call): 7 listed answers the bank lacks; 0 proposed sources exist (design/source-audit/aapi-computing-pioneer.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Nasir Ahmed**: He co-invented the discrete cosine transform (DCT) that underpins JPEG, but almost nobody could name him unprompted, and he is a documented Indian-born American engineer.
- **Works on my machine: Tsutomu Shimomura**: His 1994 hunt for hacker Kevin Mitnick is a famous cybersecurity story that people still retell, and it is his most-cited computing claim to fame.

Contenders:

- Bit Flip: Lov Grover: Grover's search algorithm is famous among quantum computing people, so it is real but less exotic than Ahmed.
- Bit Flip: Leon O. Chua: He predicted the memristor, a fourth circuit element, which makes him a known but niche pick for circuit theorists.
- Bit Flip: Peter Chen: He created the entity-relationship model, which database students meet, so he is obscure but not truly exotic.
- Works on my machine: Feng-hsiung Hsu: His Deep Blue chess machine beating Kasparov is a well-known milestone, but it is a respected story rather than a retold oddity.
- Works on my machine: Sanjay Ghemawat: He co-designed Google's MapReduce and GFS, which are influential but not the kind of story people reach for to sound clever.
- Works on my machine: Theodore Ts'o: He is a long-time Linux ext4 maintainer whose name is known in kernel circles, but he lacks a famous story.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## aapi-computing-pioneer
_Name an Asian American or Pacific Islander computing pioneer_

Works on my machine:
- [ ] Sanjay Ghemawat
- [ ] Feng-hsiung Hsu
- [ ] Narendra Karmarkar
- [ ] Tsutomu Shimomura
- [ ] Theodore Ts'o
- [ ] other: 

Bit Flip:
- [ ] Nasir Ahmed (engineer)
- [ ] Lov Grover
- [ ] Tsutomu Shimomura
- [ ] Leon O. Chua
- [ ] Lixia Zhang
- [ ] Peter Chen
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 0 |
| harvest | done | 0 |
| filter | done | 34 |
| compare | done | 0 |
| escalate | done | 79 |
| merge | done | 10 |
| aliases | done | 17 |
| recall | done | 7 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 0 |
| report | running |  |
