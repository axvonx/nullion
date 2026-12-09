# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: security.

## penetration-testing-tool

16 candidates; 3 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Metasploit | 0 | 1 | 12 | 0.80 | npe | counts | off-by-one | — |
| Garak | 0 | 1 | 9 | 0.80 | bitflip | pin | heisenbug | — |
| ZMap | 0 | 1 | 5 | 0.71 | womm | pin | race | — |
| Canvas | 0 | 1 | 4 | 0.68 | heisenbug | judge | heisenbug | — |
| Nessus | 0 | 3 | 2 | 0.59 | npe | judge | npe | — |
| Nikto | 0 | 1 | 1 | 0.52 | npe | judge | npe | — |
| Nmap | 0 | 0 | 9 | 0.40 | off-by-one | judge | off-by-one | — |
| Syzkaller | 0 | 0 | 7 | 0.36 | race | judge | race | — |
| American Fuzzy Lop | 0 | 0 | 3 | 0.24 | leak | judge | leak | — |
| Burp Suite | 0 | 0 | 3 | 0.24 | off-by-one | judge | off-by-one | — |
| Mimikatz | 0 | 0 | 1 | 0.12 | npe | judge | npe | — |
| Core Impact | 0 | 0 | 1 | 0.12 | race | judge | race | — |
| Impacket | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| OneFuzz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Immunity Debugger ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nexpose ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## penetration-testing-tool
_Name a penetration testing tool_

Works on my machine:
- [ ] Syzkaller
- [ ] ZMap
- [ ] Impacket
- [ ] American Fuzzy Lop
- [ ] Garak
- [ ] other: 

Bit Flip:
- [ ] Canvas
- [ ] Immunity Debugger
- [ ] Garak
- [ ] ZMap
- [ ] OneFuzz
- [ ] Impacket
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 38 |
| harvest | done | 8 |
| filter | done | 45 |
| compare | done | 0 |
| escalate | done | 22 |
| merge | done | 15 |
| obvious | done | 21 |
| recall | failed | 58 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 21:16 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/penetration-testing-tool.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Garak; Impacket, ZMap): the owner vets them
- scripts/bank/obvious-draft/penetration-testing-tool.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 16, pass B kept 10 of 193 harvested lines |
| obvious coverage | PASS | 8/8 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/penetration-testing-tool-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 43/65 answers have a verified link (66%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 65 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 2 | 0 |
| Null pointer exception | 13 | 13 |
| Memory leak | 7 | 7 |
| Race condition | 25 | 25 |
| Heisenbug | 14 | 14 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## penetration-testing-tool
_Name a penetration testing tool_

Works on my machine:
- [ ] Syzkaller
- [ ] ZMap
- [ ] Impacket
- [ ] American Fuzzy Lop
- [ ] Garak
- [ ] other: 

Bit Flip:
- [ ] Canvas
- [ ] Immunity Debugger
- [ ] Garak
- [ ] ZMap
- [ ] OneFuzz
- [ ] Impacket
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 38 |
| harvest | done | 8 |
| filter | done | 45 |
| compare | done | 0 |
| escalate | done | 22 |
| merge | done | 15 |
| obvious | done | 21 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 29 |
| precision | done | 35 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:14 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Netcat.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/penetration-testing-tool.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:14 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (1701): Crack, Web Cache Vulnerability Scanner, ACSTIS, AQUATONE, BeEF, Cloud Container Attack Tool, DomainPasswordSpray, FOCA, Industrial Exploitation Framework, OWASP Offensive Web Testing Framework, PETEP, Pentest Collaboration Framework, PRET, rid_enum, Social-Engineer Toolkit (SET), SPARTA, ssh-mitm, Smart Install Exploitation Tool (SIET), T50, The Pentester's Framework, Windows Credentials Editor, Windows Exploit Suggester, WordPress Exploit Framework, AdaptixC2, AFL++, apt2, arp-scan, AzureHound, Backdoor Factory, bbqsql, BDFProxy, BlindElephant, BloodHound.py, bruteforce-salted-openssl, BruteShark, bypass-firewall-dns-history, Chisel, Cisco Auditing Tool (CAT), Cisco Global Exploiter, clusterd, creddump, cupid-hostapd, Datasploit, deblaze, dnscat2, Donut, dploot, DumpsterDiver, evil-winrm-py, fimap, findmyhash, FruityWiFi, Ghost Phisher, GoLismero, Grabber, WiFi Coconut, hexorbase, HexStrike AI, hostapd-mana, hostapd-wpe, Intersect, Evilgrade, jboss-autopwn, jSQL Injection, keimpx, KillerBee, King Phisher, KRACK attacks scripts, Ligolo-ng, Linux Exploit Suggester, MANA Toolkit, Merlin, MFCUK, MFOC, mfterm, Miranda, MITMf, Name-That-Hash, neighbor-cache-fingerprinter, netwag, nfspy, O-Saft, OSRFramework, passing-the-hash, pdgmail, PEASS-ng, php-vulnerability-hunter, plecost, PowerFuzzer, Proxmark3, proxychains, ProxyStrike, pskracker, Faraday, RFIDIOt, RouterKeygen, RouterSploit, sandsifter, Scapy, Smartphone Pentest Framework, SniffJoke, Sparrow-wifi, SprayingToolkit, sslcaudit, sslstrip, Starkiller, THC-IPv6, Tinfoleak, u3-pwn, ua-tester, Ubertooth, unix-privesc-check, webhandler, WiFi-Pumpkin3, wifitap, wol-e, WPA Sycophant, WPA2 Half Handshake Crack, xpire-crossdomain-scanner, Yersinia, 0trace.sh, $ 6lowpan-tester, SIPdump, amap, Armitage, asleap, atomizer, berate_ap, Blue Hydra, $ captiveflask, CeWL, chntpw, cloud_enum, coWPAtty, Cymothoa, DHCPig, dnscat, dnsmap, dsniff, edb, exe2hex, EyeWitness, fcrackzip, $ hb_honeypot.pl, Hexinject, ike-scan, iodine, IVRE, krbrelayx, ldapdomaindump, ligolo-mp, LinPEAS, mailsnarf, mausezahn, Ncat, Netwox, Nipper, Nping, pnscan, Pocsuite3, PROTOS, proxify, pspy, RFCat, sfuzz, SIPcrack, Sippts, Snaffler, snmp-check, SpiderFoot, testssl.sh, TShark, Unicornscan, Uniscan, $ wcvs, WinPEAS, WitnessMe, 0d1n, 0trace, ACLight, Airgeddon, Anevicon, AVET, AutoSploit, Bella, BoopSuite, Brakeman, BruteForce Wallet, Bully, Catphish, CertGraph, Cloakify, CloudFail, CloudHunter, Cloudsplaining, DVCS Ripper, DeathStar, Debookee, DotDotPwn, EvilOSX, Evilginx2, ExploitPack, Fiddler, FiercePhish, Fluxion, Frida, Fridax, GCPBucketBrute, GDB-PEDA, Ghidra, GitTools, GoCrack, GooDork, GyoiThon, Habu, IKEForce, Intercepter-NG, Intrigue, Inveigh, JWT Cracker, Kadimus, LFISuite, LaZagne, Lair, Lambda-Proxy, Legion, LinEnum, Lynis, Magic Unicorn, MailSniper, Modlishka, Ncrack, Netzob, Nipe, NoSQLMap, OllyDbg, OnionScan, OpalOPC, PCILeech, Packet Squirrel, PhpSploit, Poisontap, Postenum, Praeda, Pupy, pwntools, QueenSono, Raccoon, rarcrack, Reconmap, RedELK, ReelPhish, RsaCtfTool, Ruler, RustScan, SCOMDecrypt, SSLyze, ScanCannon, SharPyShell, Shellter, Shodan, SigPloit, SimplyEmail, Skiptracer, Slowloris, Sn1per, SocialFish, StegCracker, TrevorC2, Tsunami, UFONet, USB Rubber Ducky, UniByAv, VHostScan, Veil, Vuls, WPSploit, WebReaver, WhatBreach, WhatWaf, WhatWeb, WiFi Pineapple, WiFi-Pumpkin, WinPwn, WireEdit, Zarp, a2sv, abuse-ssl-bypass-waf, acccheck, ace, aclpwn.py, activedirectoryenum, ad-ldap-enum, AD-Miner, ADAPE-Script, ADAssault, ADenum, ADExplorerSnapshot, AdFind, ADFSpray, adidnsdump, admid-pack, adminpagefinder, admsnmp, adPEAS, aesfix, aeskeyfind, aesshell, agafi, aggroargs, aimap, aiodnsbrute, airflood, airoscript, airpwn, AJPfuzzer, albatar, allthevhosts, AltDNS, alterx, amber, AndroBugs, Apktool, AndroidPINCrack, angr, angrop, anubis-netsec, ApacheTomcatScanner, apacket, aphopper, apkhunt, APKLeaks, apnbf, apple_bleee, Arjun, arpoison, arpwner, asnmap, asp-audit, assetfinder, Astra, atear, atscan, Attack Surface Mapper, AutoRecon, AutoSINT, aws-extender-cli, aws-iam-privesc, AWSBucketDump, Azazel, Aztarna, b374k, backcookie, backdoor-apk, backdoorme, backdoorppt, backfuzz, backoori, bad-pdf, badkarma, BadSecrets, badtouch, bagbak, bamf-framework, BARF, barmie, barq, Bashfuscator, bashscan, BBOT, BBScan, BED, Belati, beleth, BeRoot, BFAC, bfbtester, bfuzz, bgp-md5crack, BillCipher, binex, bing-ip2hosts, bing-lfi-rfi, Bingoo, binproxy, birp, bkcrack, bkhive, BlackEye, blackhash, bleah, bletchley, blindsql, blindy, Blisqy, bloodyAD, bluebox-ng, BlueBugger, BlueDiving, bluefog, bluelog, BluePot, BlueRanger, bluescan, bluesnarfer, bluffy, bluphish, Bluto, bmc-tools, bob-the-butcher, bonesi, boofuzz, bopscrk, botb, Bowcaster, braa, brainstorm, brosec, bruteforce-luks, brutemap, brutespray, BruteSSH, Brutex, brutexss, Brutus, bsqlbf, Bsqlinjector, bss, bt_audit, btcrack, Btlejack, btproxy-mitm, btscanner, byepass, c5scan, c7decrypt, cSploit, cachedump, cai, Caido, MITRE Caldera, Cameradar, camover, CANalyzat0r, cangibrina, Cansina, CANtoolz, capfuzz, cardpwn, Cariddi, Car Whisperer, CCrawlDNS, CDPSnarf, cecster, celerystalk, cero, certi, Certipy, certsync, ChameleonMini, changeme, Chankro, chaos-client, chaosmap, chaosreader, chapcrack, check-weak-dh-ssh, CHIPSEC, Chiron, Choronzon, chownat, chrome-decode, chromefreak, chronoleak, chw00t, cintruder, cipherscan, CIRT Fuzzer, Cisco Auditing Tool, cisco-ocs, cisco-scanner, cisco-snmp-enumeration, cisco-snmp-slap, Cisco Torch, cisco5crack, cisco7crack, CJexploiter, Clairvoyance, cloud-audit, cloud-buster, cloudflare-enum, cloudlist, cloudmare, CloudSploit, cloudunflare, CmosPwd, cms-explorer, cms-few, CMSeeK, cmsfuzz, CMSmap, cmsscan, cmsscanner, cnamulator, Coercer, CommonSpeak, compp, configpush, conpass, Cookie Cadger, CORScanner, CORStest, Corsy, Cr3dOv3r, crabstick, cracken, crackhor, Crackle, crackpkcs12, CrackQ, CrackQL, crawlic, creddump7, credmap, CredMaster, CredSniper, Creepy, CribDrag, crlf-injector, CRLFuzz, CrossLinked, Crowbar, Crozono, Crunch, Cryptcat, Cryptohaze Multiforcer, CSRF Tester, ct-exposer, ctftool, cupid-wpa, CUPP, cybercrowl, cyberscan, d-tect, dagon, Dalfox, daredevil, dark-dork-searcher, DarkArmour, darkbing, Dark-d0rk3r, darkdump, darkjumper, DarkMySQLi, darkspiritz, datajackproxy, DAVScan, DAVTest, dawnscanner, DBPwAudit, dbusmap, DCrawl, debinject, DEEPCE, Demiguise, depdep, Device Pharmer, dhcdrop, dhcpf, dhcpoptinj, dirble, DirBuster, DirBuster-ng, Dirhunt, dirscraper, dirsearch, dirstalk, Dizzy, DKMC, DMitry, dnmap, dns-parallel-prober, dns2tcp, dnsbf, dnsbrute, dnscan, dnschef, dnscobra, dnsdrdos, dnsenum, dnsfilexfer, dnsgen, dnsgoblin, dnsobserver, dnsprobe, dnsrecon, dnssearch, dnsspider, DNSteal, dnstwist, dnsvalidator, dnsx, docem, dockerscan, domain-analyzer, Domained, DomainHunter, Domato, domi-owned, DonPAPI, dontgo403, doona, Doork, dork-cli, dorkme, dorknet, dorkscout, dos-over-tor, dpscan, DR. CHECKER, Dr0p1t Framework, DracNmap, dragon-backdoor, driftnet, dripper, Droopescan, Drozer, DrupalScan, drupwn, dsss, dsstore-crawler, DSXS, Dublin Traceroute, DuffleBag, Dumpzilla, Duplicut, dwarf, EAPeak, EAPHammer, eapmd5pass, easy-creds, easyfuzzer, ecfs, eigrp-tools, elevate, elite-proxy-finder, email2phonenumber, emldump, emp3r0r, Enteletaor, enum4linux, enum4linux-ng, enumerate-iam, enumiax, Enyelkm, erase-registrations, ERESI, erl-matter, eternal_scanner, etherchange, etherflood, Evil-SSDP, evil-winrm, EvilClippy, evilize, evillimiter, exe2hexbat, ExifLooter, extended-ssrf-search, extractbitlockerkeys, Eyeballer, eyepwn, F-Scrack, facebash, facebookosint, facebot, facebrok, facebrute, fakeap, fakedns, FakeNet-NG, fakenetbios, fav-up, FavFreak, fbht, FDsploit, Featherduster, fernmelder, feroxbuster, fgscanner, fi6s, Fierce, fiked, filebuster, FileFuzz, filegps, fileintel, filibuster, FinalRecon, Findsploit, Find-UncommonShares, firebaseenum, Firecat, firefox_decrypt, FireProx, Firewalk, Firmwalker, flashscanner, flashsploit, flask-unsign, Flunymous, forkingportscanner, formatstringexploiter, fortiscan, fpdns, fragrouter, FreeRADIUS-WPE, fscan, ftester, ftp-fuzz, ftp-scanner, ftp-spider, ftpmap, FTPScout, Fuddly, Fusil, Fuxploider, fuzzap, fuzzball2, FuzzBunch, fuzzdiff, Fuzzowski, fuzztalk, gOSINT, gadget-inspector, GadgetToJScript, Galleta, gasmask, gatecrasher, gau, gcat, GEF, Genisys, Gerix WiFi Cracker, getsids, getsploit, GGGooglescan, gh-dork, Ghauri, ghettotooth, ghostdelivery, GhostPack, GHunt, girsh, Giskismet, git-dump, git-dumper, GitHound, git-scanner, git-wild-hunt, GitDorker, gitem, gitGraber, GitHack, github-dorks, github-subdomains, githubcloner, GitMails, GitMiner, GitRecon, Gitrob, GitXRay, Gloom, glpwnme, gMSADumper, go-windapsearch, gobd, goddi, godoh, GoldenEye, GoMapEnum, GooFuzz, goog-mail, googlesub, Goohak, goop, GooScan, Gopherus, gospider, gowitness, GPOwned, gpp-decrypt, Grammarinator, graphinder, graphql-cop, graphql-path-enum, GraphQLmap, graphw00f, graudit, grepforrfi, grpc-pentest-suite, gsmevil2, gspoof, gtfoblookup, gtp-scan, gwtenum, h2buster, h2csmuggler, h2t, h8mail, hackredis, hakku, hakrawler, hakrevdns, Halberd, Hamster, hash-buster, hash_extender, hashcatch, HashPump, hatcloud, hate_crack, Havoc, hbad, hcraft, hcxtools, heartleech, hekatomb, hellraiser, Hetty, hexhttp, hidattack, HiddenEye, hikpwn, hoaxshell, hodor, holehe, homepwn, HostHunter, hping3, hsecscan, htcap, htexploit, htpwdscan, htrosbif, http-put, http-traceroute, http2smugl, httpbog, httpforge, httpgrep, httppwnly, httprecon, httprint, httprobe, httpscreenshot, httpsniff, httpsscanner, httpx, hubbit-sniffer, HULK, humble, Hungry-Interceptor, hurl-encoder, hwk, Hyde, Hyenae, Hyperfox, Hyperion Crypter, iaxflood, iaxscan, ibombshell, iBrute, iCloudBrutter, icmpquery, icmpsh, icmptx, id-entify, idb, ident-user-enum, identYwaf, idswakeup, ifuzz, IIS ShortName Scanner, iisbruteforcer, ikecrack, ikeprobe, ikeprober, ilo4-toolbox, Inception, Infection Monkey, Infernal Twin, Infoga, Inguma, injectus, Inquisitor, InSpy, InstagramOSINT, InstaShell, Interactsh Client, Interlace, intrace, Inundator, INURLBR, inviteflood, Invoke-CradleCrafter, Invoke-DOSfuscation, Invoke-Obfuscation, IoTAudit, ip-https-tools, ipmipwn, IPv666, ipv6toolkit, IRPAS, ISR-Evilgrade, issniff, jackdaw, Jaeles, JavaSnoop, JBroFuzz, JBrute, jdwp-knife, JexBoss, JNDI-Injection-Exploit, Johnny, Jok3r, jomplug, jooforce, joomlascan, JoomlaVS, JoomScan, JSP File Browser, jsparser, JStillery, JuicyPotato, juumla, jwscan, jwt-hack, jwt-key-recovery, jwt_tool, jwtcat, Jynx2, kacak, Kamerka, katana-framework, katsnoop, kautilya, Kekeo, Kerbcrack, kerberoast, kerbrute, kernelpop, keyhound, KickThemOut, Kiterunner, Kitty, klar, knxmap, Koadic, krbjack, KScan, kube-hunter, kubesploit, KubeStriker, kwetza, LAPSDumper, lazydroid, lbd, lbmap, ldap-brute, ldapconsole, ldapenum, ldapmonitor, ldapwordlistharvester, ldeep, LeakLooker, LethalHTA, Leviathan, levye, lfi-autopwn, lfi-exploiter, lfi-fuzzploit, lfi-image-helper, lfi-scanner, lfi-sploiter, LFiFreak, LFImap, lft, lhf, Liffy, limelighter, linikatz, linkedin2username, LinkedInt, LinkFinder, Linset, linux-inject, Linux Smart Enumeration, lisa.py, littleblackbox, littlebrother, locasploit, lodowep, log4j-bypass, log4j-scan, logmepwn, lorg, lsrtunnel, LulzBuster, macchanger, MageScan, Maigret, maligno, Mallory, malybuzz, mando.me, MANSPIDER, OWASP Mantra, marshalsec, Maryam, massbleed, massdns, massexpconsole, matahari, mbenum, MDCrack, MDK3, mdns-recon, meg, Melkor, Mentalist, Metabigor, Metafinder, Metagoofil, meterssh, Metoscan, MFSniffer, Microsploit, Middler, mimipenguin, minimysqlator, mitm6, mitmap, mitmer, mkbrutus, MobSF, mongoaudit, monsoon, moonwalk, mooscan, morxbrute, morxbtcrack, morxcrack, morxtraversal, mosca, MQTT-PWN, mrkaplan, mrsip, MSFPC, msmailprobe, MSSQLPwner, mssqlrelay, mssqlscan, msvpwn, mtscan, multiinjector, multitun, Muraena, mybff, myjwt, naabu, naft, nasnum, nbname, NBNSpoof, NBTEnum, nbtscan, Needle, Nemesis, Neo-reGeorg, Nerva, net-creds, netattack, Netdiscover, NetRipper, netscan2, Netsed, NetStumbler, Nettacker, Nexfil, nextnet, nfsshell, nili, Nimbostratus, nimrm, Nipper-ng, Nishang, njsscan, NmapSI4, nmbscan, nosqlattack, NoSQLi, nox-framework, nsec3map, nsec3walker, NTDSXtract, ntlm_theft, NTLMRecon, ntp-ip-enum, ntpdos, nullinux, nullscan, nxcrypt, o365enum, o365spray, oat, obexstress, objection, ODAT, ofp-sniffer, OkAdminFinder, OMEN, one-lin3r, onesixtyone, OneTwoPunch, opendoor, Operative, Oscanner, OSI.IG, OSINT-SPY, Osinterator, Osintgram, Osueta, Otori, outlook-webapp-brute, OWASP BywAF, OWASP ZSC, OWTF, p0f, pack, Packit, Pacu, PadBuster, pagodo, Paketto, Panoptic, Pappy Proxy, parameth, parampampam, ParamSpider, paranoic, Paros, Parsero, PasteJacker, Patator, payloadmask, pblind, pbscan, pcapteller, PCredz, pdf-parser, pdfgrab, Peach Fuzzer, PeepingTom, Peirates, pemcrack, PenBox, pencode, penelope, PenTBox, PentestGPT, pentestly, PentMenu, PhanTap, Phantom-Evasion, PhantomCollect, Phishery, PhoneInfoga, PhoneSploit, Photon, php_mt_seed, PHPGGC, phpstress, Phrasendrescher, PingCastle, pip3line, PivotSuite, pixload, pkcrack, PKINITtools, plcscan, plown, PMapper, pmdump, Pompem, poracle, PoshC2, PowerCat, PowerLessShell, PowerShdll, PowerStager, pown, ppfuzz, ppmap, ppscan, pr0cks, pre2k, PRINCE Processor, profuzz, promiscdetect, promptfoo, PROTOS SIP, protosint, Prowler, proxenet, proxyscan, ps1encode, pscan, pshitt, PStoreView, pth-toolkit, punter, pureblood, puredns, pwdlogy, pwdump, Pwnagotchi, pwnat, pwncat, pwndbg, pwndora, pwndrop, pwnedOrNot, pwnloris, PyADRecon, pybozocrack, Pydictor, pyersinia, PyExfil, pyfiscan, Pyfuscation, pyGPOAbuse, PyJFuzz, pykek, PyMiniFakeDNS, Pyrasite, PyRDP, pyssltest, pytacle, Pytbull, Pythem, trackerjacker, ROPgadget, QARK, QRLJacker, qsslcaudit, QuickRecon, RainbowCrack, RapidScan, ratproxy, RATS, rdesktop-brute, rdp-sec-check, RDPassSpray, recollapse, Reconnoitre, reconscan, ReconSpider, Recursebuster, RedHawk, redeye, Redfang, redirectpoison, RedSnarf, reGeorg, relay-scanner, remot3d, Remote Method Guesser, Reptor, RESTler, Retire.js, reverseip, revsh, rext, rfcrack, rfidtool, richsploit, rickshell, ridrelay, ripdc, riwifshell, rlogin-scanner, RMIscout, ROADrecon, ROADtx, Rogue MySQL Server, roguehostapd, rombuster, rootbrute, ROPMe, Ropper, roputils, routerhunter, RouterKeygenPC, rpcsniffer, rpivot, rshijack, rspet, rtp-flood, RTPBreak, rupture, rustbuster, RustHound, rww-attack, S3Fuzzer, s3enum, S3Scanner, s7scan, sambascan, samdump2, Sandmap, sawef, sb0x, sbd, scanless, ScanSSH, scavenger, SCCMHunter, schnappi-dhcp, Scout2, ScoutSuite, scrape-dns, Scrying, sctpscan, sdnpwn, SecretFinder, see-surf, Seeker, seekr, Sergio-Proxy, SerialBrute, SerializationDumper, Seth, sh00t, shad0w, ShareEnum, SharpFuzz, SharpHound, SharpShooter, Shellerator, shellfire $, ShellNoob, ShellPop, Shellsploit, Sherlock, shhgit, ShortScan, shosubgo, shreder, ShuffleDNS, sickle, SIDGuesser, SigThief, SILENTTRINITY, simple-ducky, simpleemailspoofer, SIMtrace 2, SinFP, SIPArmyKnife, SIPBrute, sipffer, SIPp, sipsak, sipscan, sipshock, SIPVicious, Sitadel, sjet, SkyJack, skype-dump, skypefreak, SlackPirate, sleuthql, slipit, sloth-fuzzer, SlowHTTPTest, Slowloris-py, slurp-scanner, smali-cfgs, Smalisca, smap, smbbf, smbclient-ng, smbmap, smbspider, smbsr, smod, smtp-fuzz, smtp-user-enum, smtpmap, smtpscan, smtptester, smuggler, sn00p, sn0int, snallygaster, snapception, snarf-mitm, sniff-probe-req, sniffglue, snmp-brute, snmp-fuzzer, snmpenum, snmpscan, snoopbrute, Snoopy-NG, Sobelow, Social-Analyzer, Social Mapper, social-vuln-scanner, socialpwned, socialscan, socketfuzz, sourcemapper, Sparty, speedpwn, spfmap, spiderpig-pdffuzzer, SPIKE, SPIKE Proxy, spipscan, sploitctl, Sploitego, Sploitscan, spoofcheck, Spooftooph, Spoofy, Spookflare, spray, spray365, SprayCharles, SprayHound, Spraykatz, Spyse, sqid, sqlbrute, sqldict, SQLiVulScan, sqlninja, sqlpat, SQLPing, SQLPowerInjector, sqlsus, ssh-privkey-crack, sshatter, sshfuzz, sshprank, sshscan, sshtrix, ssldump, sslmap, sslnuke, sslscan, sslsniff, SSLsplit, sslstrip2, ssrf-proxy, SSRFmap, SSTImap, starttls-mitm, sticky-keys-hunter, Stowaway, Striker, StripTLS, strutscan, subbrute, subdomainer, Subjack, subjs, Sublert, Sublist3r, SubOver, Subscraper, Subterfuge, Subzy, Sucrack, suid3num, Sulley, SuperScan, svn-extractor, swaks, Swap Digger, Swarm, SWFIntruder, sylkie, SYNScan, syringe, tachyon-scanner, takeover, taof, targetedKerberoast, tchunt-ng, tcpcontrol-fuzzer, tcpjunk, tcptraceroute, Teamsploit, TeamsUserEnum, tell-me-your-secrets, Termineter, tftp-bruteforce, tftp-fuzz, tgcd, thc-keyfinder, THC-PPTP-Bruter, thc-smartbrute, THC-SSL-DoS, thcrut, TheFatRat, themole, TIDoS Framework, tinfoleak2, tinja, titus, TLS-Attacker, tls-map, tls-prober, tlsenum, tlsfuzzer, TLSPretense, TLSSLed, tlsx, token-hunter, token-reverser, tomcatWarDeployer, topera, TorCrawl.py, Torshammer, tplmap, Trape, traxss, TrevorProxy, TREVORspray, Trixd00r, TrueCrack, Truegaze, truehunter, TruffleHog, trusttrees, ttpassgen, Tunna, tweets-analyzer, tweetshell, twofi, Typo3scan, uberfile, udork, udp-hunter, ufo-wardriving, uhoh365, umap, Umit, uncover, unibrute, Unicorn, unifuzzer, uniofuzz, Untwister, UPnP Pentest Toolkit, upnpscan, Uptux, URLCrazy, urlextractor, username-anarchy, userrecon, uw-udpscan, v3n0m, vault-scanner, vbrute, VBScan, VCSmap, Venom, Villain, Viproy VoIP Kit, visql, Vlany, vmap, VNCrack, VoIPER, VoIP Hopper, volana, vpnpivot, vsaudit, vScan, Vulmap, vulnerabilities-spider, vulnx, w13scan, WAFNinja, wafp, wafpass, wafw00f, waidps, WAScan, waybackpack, waybackurls, waymore, wayparam, Windows Credential Editor, wePWNise, Webacoo, Webanalyze, webborer, webenum, webkiller, webpwn3r, webrute, WebScarab, webscreenshot, Webshag, WebSlayer, WebSploit, WebTech, webxploiter, Weeman, Weevely, WeirdAAL, wepbuster, wesng, Whapa, WhatsMyName, whichcdn, Whispers, WhiteWidow, wifi-autopwner, wifi-honey, wifibroot, wificurse, wifijammer, Wifiphisher, wig, wildpwn, windapsearch, windows-privesc-check, wirouter-keyrec, wmat, wordbrutepress, wordpresscan, wpa-bruteforcer, wpbf, wpbrute-rpc, wpbullet, wpforce, wpintel, wpprobe, WPSeku, wpsik, wpsweep, wreckuests, ws-attacker, WSFuzzer, wssip, WSUSpect Proxy, wups, X-Scan, x8, XCAT, Xerosploit, xfltreat, xmlrpc-bruteforcer, xorbruteforcer, xpl-search, xrop, XSpear, xspy, XSRFProbe, XSS-Freak, XSSCon, XSScrapy, XSSer, xssless, xsspy, xsss, xssscan, XSSniper, XSSTracer, XSStrike, xssya, xwaf, XXEinjector, xxexploiter, xxxpwn, yasat, YAWAST, yinjector, ysoserial, zackattack, zeratool, zeus-scanner, ZGrab, zirikatu, Zizzania.
- Folded into an existing answer as an alias (41): Airgraph-ng -> Aircrack-ng, Kismet lorapipe capture driver -> Kismet, Kismet mm8108-halow capture driver -> Kismet, Kismet nRF51822 capture driver -> Kismet, Kismet nRF52840 capture driver -> Kismet, Kismet nRF MouseJack capture driver -> Kismet, Kismet NXP KW41Z capture driver -> Kismet, Kismet Radiacode USB capture driver -> Kismet, Kismet sdr_rtl433 capture driver -> Kismet, Kismet sdr_rtladsb capture driver -> Kismet, Kismet sdr_rtlais capture driver -> Kismet, Kismet sdr_rtlaisadsb capture driver -> Kismet, Kismet RZ KillerBee capture driver -> Kismet, Kismet serial RadView capture driver -> Kismet, Kismet Sniffle BLE capture driver -> Kismet, Kismet TI CC2531 capture driver -> Kismet, Kismet capture for TI CC2540 -> Kismet, Kismet capture for Ubertooth One -> Kismet, kismet-capture-usbwifi $ kismet_cap_usbwifi -> Kismet, Kismet capture for WCH BLE Analyzer Pro -> Kismet, Kismet plugins -> Kismet, ophcrack-cli -> Ophcrack, kismet_server -> Kismet, mitmdump -> mitmproxy, mitmweb -> mitmproxy, msfconsole -> Metasploit, recon-cli -> Recon-ng, recon-web -> Recon-ng, sqlmapapi -> sqlmap, Cobalt Strike team server -> Cobalt Strike, tkiptun-ng -> Aircrack-ng, xHydra -> Hydra, Zenmap -> Nmap, Bettercap UI -> Bettercap, cudaHashcat -> Hashcat, GVM -> OpenVAS, Hydra-GTK -> Hydra, kismet-capture-usbwifi -> Kismet, kismet-core -> Kismet, kismet-logtools -> Kismet, oclHashcat -> Hashcat.
- Rejected to design/inbox-rejected/penetration-testing-tool.md: 791.
- Left for you in the Inbox: 1081 (1061 unsure, 20 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:34 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (134): PTF, WPScan, EDB Debugger, netsniff-ng, passivedns-client, proxychains-ng, secure-socket-funneling-windows-binaries, Xprobe2, addspn, afl-fuzz, fping, sslstrip3, $ statsgen, unhide, urlsnarf, usufy, wash, webmitm, webspy, wesside-ng, wig-ng, winexe, wmis, $ wp3, $ xplico, Bash Bunny, Beelogger, ZoomEye, Athena SSL Scanner, Canari, CVE-Search, davoset, detect-sniffer, Detectem, dff-scanner, directorytraversalscan, dirscanner, dnspredict, Dorkbot, drupal-module-enum, dtp-spoof, eggshell, Evil Maid, evilpdf, fockcache, Grype, htshells, jira-scan, Kalitorify, Katana, LTE-Cell-Scanner, LyricPass, MagicTree, mailcat, malicious-pdf, MouseJack, nacker, nsoq, ntds-decode, ntlm-challenger, ntlm-scanner, ntlmv1-multi, ntp-fingerprint, objdump2shellcode, OctoPwn Web, orakelcrackert, OSfooler-ng, OWABF, padoracle, panhunt, PassGAN, peCloakCapstone, peach-fuzz, PEDA, pemcracker, qsreplace, rbndr, rdp-cipher-checker, RustHound-CE, Shellsploit Framework, smap-scanner, smbcrunch, smtp-vrfy, smuggler.py, snmpattack, snscan, spartan, ssdp-scanner, ssh-user-enum, ssl-hostname-resolver, StaCoAn, stews, Syborg, tactical-exploitation, taipan, talon, tcpxtract, tnscmd10g, urldigger, urx, user-scanner, usernamer, userrecon-py, vane, videosnarf, vnak, vnc_bypauth, VoIPong, wdict, webhunter, webspa, Weevely3, wifiscanmap, winfo, XXEserv, xxxpwn-smart, Yasca, ZDNS, ZGrab 2, Charles Proxy, China Chopper, Dradis Framework, Firesheep, HCL AppScan, KisMAC, Kon-Boot, L0phtCrack, SAINT, SATAN, SoftWare Hash IDentifier, tcpkill, ToneLoc, WarVOX, ZmEu.
- Folded into an existing answer as an alias (8): Ligolo-ng agent -> Ligolo-ng, Ligolo-ng proxy -> Ligolo-ng, rcrack -> RainbowCrack, rcracki_mt -> RainbowCrack, rsf.py -> RouterSploit, Uniscan-GUI -> Uniscan, covenant-kbx $ -> Covenant, sslscan2 -> sslscan.
- Rejected to design/inbox-rejected/penetration-testing-tool.md: 90.
- Left for you in the Inbox: 871 (851 unsure, 20 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
