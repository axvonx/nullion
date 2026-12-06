# Scope: Name a data breach
id: data-breach · by: claude (draft: the owner may veto any line)

A named incident in which personal data, confidential records or credentials were exposed to or taken by people who should not have had them, identified by the victim organization (Equifax, Target) or by the incident's own name (MOVEit, Heartbleed-era leaks excepted unless a breach is the point). It covers hacks, insider thefts, misconfigured storage and scraped or leaked dumps, from any sector and any year. Malware outbreaks, outages and misuse of data that was never breached do not count.

## Sub-kinds
- Corporate customer-data breaches: Equifax, Target, Yahoo, Marriott/Starwood, Capital One, T-Mobile, Home Depot, Adobe.
- Government and public-sector breaches: OPM, IRS Get Transcript, Anthem-era health-agency leaks, US Voter database leaks, Estonian and Philippine registries.
- Dating, social and consumer-site breaches: Ashley Madison, LinkedIn 2012, MySpace, Facebook 2019 and 2021 scrapes, Dropbox 2012, Adobe 2013.
- Supply-chain and file-transfer breaches: MOVEit, Accellion FTA, SolarWinds (Sunburst), Kaseya's customer data fallout, Okta support-system breach.
- Credential dumps and compilations: Collection #1, RockYou2021, Anti Public, Exploit.in, Breach Compilation (BreachCompilation), RockYou (2009).
- Leaks by insiders, whistleblowers or misconfiguration: Panama Papers, Snowden's NSA documents, Cambridge Analytica-era data access, Capital One's S3 exposure, Sony Pictures hack.
- Healthcare and financial-record breaches: Anthem, Premera, Change Healthcare, Heartland Payment Systems, Experian/T-Mobile 2015.

## In
- A breach named by the victim (Yahoo, Target, Equifax) or by a nickname (Collection #1, Panama Papers, Sunburst when stressing data theft).
- Large credential dumps and scraped datasets that exposed personal data, even when no single victim organization was hacked.
- Breaches by external attackers, insiders and accidental exposure alike (open S3 buckets, unsecured databases).
- A single named incident, even if the same organization suffered several (Yahoo 2013, Yahoo 2014); the organization name alone suffices.
- Historical breaches before the web (TJX 2007, CardSystems 2005, ChoicePoint 2005).

## Out
- Malware and ransomware outbreaks with no data exposure (WannaCry, NotPetya, Mirai).
- Outages and service failures (AWS S3 2017 outage, CrowdStrike July 2024).
- Vulnerabilities and bugs by themselves (Heartbleed, Shellshock, Log4Shell, EternalBlue): the flaw is not the breach.
- Data misuse without a breach: Cambridge Analytica's use of data users consented to share through an app is a grey case; the Facebook 2018 incident is out unless called a leak.
- Generic kinds of attack (phishing, SQL injection, credential stuffing) and attacker groups (Lazarus, LAPSUS$).
- Individual leaked documents or one-off stolen files not tied to a named breach.

## Examples
- off-by-one: Equifax, Yahoo, Target, LinkedIn, Adobe
- npe: Ashley Madison, OPM, Marriott, Capital One, Home Depot
- leak: MOVEit, Collection #1, Panama Papers, T-Mobile, Sony Pictures
- race: Heartland Payment Systems, Anthem, Accellion, TJX, ChoicePoint
- heisenbug: RockYou2021, Premera, Change Healthcare, Okta support system, CardSystems
