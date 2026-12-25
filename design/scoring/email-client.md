# Scoring: email-client (Name an email client or service)

205 answers (Bit Flip and Works on my machine left out); 20 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 7 (3%) | 7 | 0 |
| npe | 22 (11%) | 22 | 0 |
| leak | 13 (6%) | 13 | 0 |
| race | 17 (8%) | 17 | 0 |
| heisenbug | 146 (71%) | 146 | 0 |

Same tier as today: 205/205 (100%).

## Off-by-one (7)

Gmail 6.3 [326690c 12849q 0f 0s 0p], Yahoo Mail 6.0* [54482c 172q 0f 0s 0p], Hotmail 6.0* [0c 481q 0f 0s 0p], Outlook 5.4 [49729c 6057q 1f 0s 0p], Proton Mail 5.0* [32093c 0q 6f 0s 0p], Apple Mail 5.0* [1799c 466q 0f 0s 0p], Outlook.com 4.5 [60152c 200q 0f 0s 0p]

## Null pointer exception (22)

iCloud Mail 4.0* [29309c 2872q 1f 0s 0p], Outlook Express 4.0* [1544c 22516q 0f 0s 0p], Thunderbird 3.9 [8266c 2061q 43f 0s 0p], Outlook on the web 3.2 [1115c 713q 0f 0s 0p], Gmail app 3.0* [0c 0q 0f 0s 0p], Spark 3.0 [0c 0q 1f 0s 0p], mutt 2.9 [794c 0q 41f 0s 0p], Inbox by Gmail 2.5 [7354c 46q 0f 0s 0p], AOL Mail 2.4 [6437c 0q 0f 0s 0p], Fastmail 2.4 [2707c 0q 3f 0s 0p], Zoho Mail 2.3 [0c 758q 1f 0s 0p], Windows Mail 2.3 [509c 45q 0f 0s 0p], Lotus Notes 2.2 [5480c 3934q 0f 0s 0p], mailx 2.2 [193c 448q 19f 0s 0p], Windows Live Mail 2.2 [594c 128q 0f 0s 0p], Roundcube 2.2 [1742c 408q 18f 0s 0p], Superhuman 2.2 [3042c 0q 2f 0s 0p], Evolution 2.0 [1624c 0q 31f 0s 0p], Mail.ru 2.0 [6327c 0q 0f 0s 0p], Pine 2.0 [947c 0q 7f 0s 0p], Alpine 2.0 [967c 0q 31f 0s 0p], elm 2.0* [347c 0q 0f 0s 0p]

## Memory leak (13)

KMail 2.0 [0c 39q 33f 0s 0p], Gnus 1.9 [237c 107q 1f 0s 0p], Zimbra 1.9 [2763c 209q 0f 0s 0p], SquirrelMail 1.9 [510c 98q 9f 0s 0p], NeoMutt 1.8 [0c 46q 32f 3874s 0p], Tuta Mail 1.8 [10742c 0q 3f 8245s 0p], Mailspring 1.7 [0c 0q 16f 18060s 0p], Himalaya 1.6 [0c 0q 12f 7923s 0p], Claws Mail 1.5 [685c 31q 36f 0s 0p], Courier 1.4 [10813c 0q 6f 0s 0p], Rediffmail 1.4 [6742c 0q 0f 0s 0p], All-in-One 1.2 [0c 33q 2f 0s 0p], BigPond 1.1 [5596c 0q 0f 0s 0p]

## Race condition (17)

mu4e 1.8 [0c 13q 1f 0s 0p], notmuch 1.8 [0c 15q 25f 0s 0p], GMX Mail 1.7 [4692c 0q 0f 0s 0p], EarthLink 1.6 [2607c 0q 0f 0s 0p], Posteo 1.6 [1564c 0q 0f 0s 0p], Juno 1.6 [167c 18q 2f 0s 0p], mailbox.org 1.5 [1550c 0q 0f 0s 0p], Lavabit 1.5 [1560c 0q 0f 0s 0p], RainLoop 1.5 [0c 8q 5f 4105s 0p], Kontact 1.4 [594c 0q 29f 0s 0p], Mail.com 1.4 [3523c 0q 0f 0s 0p], Sylpheed 1.4 [314c 0q 27f 194s 0p], SOGo 1.3 [0c 0q 11f 2194s 0p], Lycos Mail 1.2 [3435c 0q 0f 0s 0p], aerc 1.2 [0c 0q 23f 0s 0p], Geary 1.1 [0c 4q 21f 0s 0p], RocketMail 1.0 [1815c 0q 0f 0s 0p]

## Heisenbug (146)

Hey 2.0 [1137c 0q 0f 0s 0p], Web.de 2.0 [962c 0q 0f 0s 0p], Eudora 2.0 [1255c 0q 0f 0s 0p], Nextcloud Mail 2.0 [0c 0q 2f 0s 0p], Mailbox 1.9 [228c 0q 1f 1s 0p], QQ Mail 1.9 [0c 0q 0f 0s 0p], rmail 1.9 [0c 2q 2f 0s 0p], Foxmail 1.8 [397c 0q 2f 0s 0p], K-9 Mail 1.7 [801c 4q 0f 0s 0p], eM Client 1.7 [781c 0q 2f 0s 0p], Windows Messaging 1.7 [85c 0q 0f 0s 0p], Netscape Messenger 1.7 [168c 0q 0f 0s 0p], Aqua Mail 1.7 [0c 0q 0f 0s 0p], Yandex Mail 1.7 [1108c 0q 0f 0s 0p], Riseup 1.6 [1024c 0q 0f 0s 0p], BlueMail 1.6 [0c 0q 3f 0s 0p], Mailbird 1.6 [492c 0q 1f 0s 0p], T-Online 1.6 [498c 0q 0f 0s 0p], Airmail 1.6 [77c 0q 0f 0s 0p], Onet Poczta 1.6 [0c 0q 0f 0s 0p], Canary Mail 1.6 [231c 0q 0f 0s 0p], NetEase Mail 1.6 [0c 0q 0f 0s 0p], Xfinity Email 1.6 [0c 0q 0f 0s 0p], Nylas Mail 1.6 [100c 0q 0f 0s 0p], VM 1.5 [0c 0q 0f 0s 0p], Samsung Email 1.5 [0c 0q 0f 0s 0p], exmh 1.5 [0c 0q 5f 0s 0p], AT&T Mail 1.4 [0c 0q 0f 0s 0p], Edison Mail 1.4 [0c 0q 0f 0s 0p], UOL Mail 1.4 [0c 0q 0f 0s 0p], Microsoft Mail 1.4 [403c 0q 0f 0s 0p], Pegasus Mail 1.4 [349c 0q 0f 0s 0p], Mew 1.4 [73c 0q 0f 0s 0p], FairEmail 1.4 [0c 0q 0f 0s 0p], Runbox 1.4 [0c 0q 1f 0s 0p], cc:Mail 1.4 [0c 0q 0f 0s 0p], Mozilla Mail & Newsgroups 1.4 [69c 0q 0f 0s 0p], Opera Mail 1.4 [0c 3q 0f 0s 0p], MailTime 1.4 [18c 0q 0f 0s 0p], Sparrow 1.3 [190c 0q 0f 0s 0p], IMP 1.3 [108c 0q 0f 0s 0p], Guerrilla Mail 1.3 [1150c 0q 0f 0s 0p], Postbox 1.3 [1098c 0q 2f 0s 0p], Hushmail 1.3 [559c 0q 0f 0s 0p], Newton Mail 1.3 [212c 0q 0f 0s 0p], Acompli 1.3 [132c 0q 0f 0s 0p], IncrediMail 1.3 [0c 0q 0f 0s 0p], Microsoft Entourage 1.3 [233c 0q 0f 0s 0p], Mailpile 1.3 [126c 0q 1f 0s 0p], Naver Mail 1.3 [0c 0q 0f 0s 0p], SnappyMail 1.2 [0c 0q 3f 0s 0p], Nine 1.2 [0c 0q 0f 0s 0p], Notion Mail 1.2 [0c 0q 1f 0s 0p], The Bat! 1.2 [304c 2q 1f 0s 0p], Mimestream 1.2 [0c 0q 1f 0s 0p], AL-Mail 1.2 [0c 0q 0f 0s 0p], GroupWise 1.2 [651c 0q 0f 0s 0p], MyMail 1.2 [441c 0q 0f 0s 0p], Shortwave 1.2 [0c 0q 13f 0s 0p], Mailfence 1.2 [1113c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
