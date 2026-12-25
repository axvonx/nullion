# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: law, legislation, privacy, data, internet, computer.

## tech-law

211 candidates; 137 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Data Act ⚠ counts said npe | 1 | 46 | 34 | 0.88 | race | judge (override) | race | — |
| GDPR | 0 | 567 | 860 | 0.80 | npe | counts | off-by-one | — |
| HIPAA | 0 | 54 | 162 | 0.80 | npe | counts | npe | — |
| AI Act | 0 | 32 | 306 | 0.76 | npe | counts | npe | — |
| CCPA | 0 | 24 | 124 | 0.71 | npe | counts | npe | — |
| Privacy Act of 1974 ⚠ counts said npe | 0 | 28 | 62 | 0.68 | race | judge (override) | race | — |
| Data Protection Act | 0 | 35 | 11 | 0.57 | npe | counts | npe | — |
| Information Technology Act ⚠ counts said npe | 2 | 0 | 106 | 0.57 | race | judge (override) | race | — |
| DORA | 0 | 6 | 75 | 0.54 | leak | counts | race | — |
| Data Protection Directive | 0 | 34 | 6 | 0.52 | leak | counts | race | — |
| Digital Services Act | 0 | 8 | 41 | 0.52 | leak | counts | leak | — |
| LGPD | 0 | 22 | 11 | 0.52 | leak | counts | race | — |
| European Health Data Space ⚠ counts said leak | 0 | 31 | 5 | 0.50 | heisenbug | judge (override) | heisenbug | — |
| MiCA | 0 | 10 | 21 | 0.49 | leak | counts | race | — |
| Framework Directive ⚠ counts said leak | 0 | 6 | 11 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| eIDAS | 0 | 8 | 7 | 0.39 | race | judge | race | — |
| RIPA | 1 | 1 | 3 | 0.38 | race | judge | race | — |
| ePrivacy Directive | 0 | 4 | 13 | 0.37 | leak | counts | leak | — |
| Data Governance Act | 0 | 7 | 6 | 0.37 | race | judge | race | — |
| FERPA | 0 | 3 | 13 | 0.35 | leak | counts | leak | — |
| COPPA ⚠ counts said leak | 0 | 3 | 12 | 0.35 | off-by-one | judge (override) | off-by-one | — |
| PIPA | 0 | 3 | 9 | 0.32 | npe | judge | npe | — |
| DMCA | 0 | 3 | 7 | 0.31 | off-by-one | judge | off-by-one | — |
| NIS2 | 0 | 1 | 15 | 0.29 | race | counts | race | — |
| Software Directive | 0 | 3 | 5 | 0.28 | race | judge | race | — |
| CPRA | 0 | 1 | 14 | 0.28 | race | counts | race | — |
| Data Retention Directive | 0 | 7 | 1 | 0.27 | race | judge | race | — |
| Delete Act | 1 | 0 | 1 | 0.25 | heisenbug | judge | heisenbug | — |
| Open Data Directive | 0 | 3 | 2 | 0.23 | heisenbug | judge | heisenbug | — |
| PSD2 | 0 | 1 | 6 | 0.22 | race | judge | race | — |
| NIS Directive | 0 | 2 | 3 | 0.22 | race | judge | race | — |
| Privacy Protection Act of 1980 | 0 | 1 | 5 | 0.21 | heisenbug | judge | heisenbug | — |
| Computer Misuse Act | 0 | 6 | 0 | 0.20 | leak | judge | leak | — |
| Signature Act | 0 | 6 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| SOPA | 0 | 2 | 2 | 0.20 | off-by-one | judge | off-by-one | — |
| Personal Data Protection Bill | 0 | 3 | 1 | 0.20 | heisenbug | judge | heisenbug | — |
| Database Directive | 0 | 3 | 1 | 0.20 | heisenbug | judge | heisenbug | — |
| Section 230 ⚠ counts said heisenbug | 0 | 0 | 10 | 0.19 | npe | judge (override) | npe | — |
| Online Safety Act | 0 | 1 | 3 | 0.18 | leak | judge | leak | — |
| FISMA | 0 | 1 | 3 | 0.18 | race | judge | race | — |
| Cyber Resilience Act | 0 | 0 | 9 | 0.18 | leak | judge | leak | — |
| Gramm-Leach-Bliley Act | 0 | 2 | 1 | 0.17 | leak | judge | leak | — |
| Digital Markets Act | 0 | 0 | 6 | 0.15 | leak | judge | leak | — |
| Children's Internet Protection Act | 0 | 3 | 0 | 0.14 | race | judge | race | — |
| Digital Signature Act | 0 | 3 | 0 | 0.14 | heisenbug | judge | heisenbug | — |
| Cybercrimes Act | 0 | 1 | 1 | 0.13 | heisenbug | judge | heisenbug | — |
| CFAA | 0 | 0 | 4 | 0.13 | npe | judge | npe | — |
| Communications Decency Act | 0 | 0 | 4 | 0.13 | leak | judge | leak | — |
| Cybersecurity Act | 0 | 0 | 4 | 0.13 | race | judge | race | — |
| Net Neutrality Regulation | 0 | 0 | 4 | 0.13 | heisenbug | judge | heisenbug | — |
| FCRA | 0 | 0 | 4 | 0.13 | race | judge | race | — |
| UCITA | 0 | 2 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| Audiovisual Media Services Directive | 0 | 2 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| Electronic Signature Act | 0 | 2 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| BIPA | 0 | 0 | 3 | 0.11 | race | judge | race | — |
| Chat Control | 0 | 0 | 3 | 0.11 | race | judge | race | — |
| CLOUD Act | 0 | 0 | 2 | 0.09 | leak | judge | leak | — |
| NET Act | 0 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| Cybersecurity Information Sharing Act | 0 | 0 | 2 | 0.09 | race | judge | race | — |
| Product Liability Directive | 0 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| CAN-SPAM Act | 0 | 1 | 0 | 0.07 | leak | judge | leak | — |
| CALEA | 0 | 1 | 0 | 0.07 | race | judge | race | — |
| Computer Security Act of 1987 | 0 | 1 | 0 | 0.07 | race | judge | race | — |
| HADOPI law | 0 | 1 | 0 | 0.07 | race | judge | race | — |
| Ley Sinde | 0 | 1 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Protecting Americans from Foreign Adversary Controlled Applications Act | 0 | 1 | 0 | 0.07 | race | judge | race | — |
| American Data Privacy and Protection Act | 0 | 1 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Omnibus Crime Control and Safe Streets Act | 0 | 1 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| EU roaming regulation | 0 | 1 | 0 | 0.07 | race | judge | race | — |
| Bundesdatenschutzgesetz | 0 | 1 | 0 | 0.07 | race | judge | race | — |
| E-Commerce Directive | 0 | 1 | 0 | 0.07 | race | judge | race | — |
| Electronic Commerce Act | 0 | 1 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| ECPA | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| CalOPPA | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Telephone Consumer Protection Act | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Digital Fairness Act | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| European Chips Act | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Copyright Directive | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Electronic Signatures Directive | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| European Accessibility Act | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Patriot Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| CISPA ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Kids Online Safety Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Stored Communications Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Child Online Protection Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Anticybersquatting Consumer Protection Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bill C-30 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| California Senate Bill 1386 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| COICA ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cybercrime Prevention Act of 2012 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DADVSI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Data Protection and Digital Information Bill ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Data Retention and Investigatory Powers Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deleting Online Predators Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Economy Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Draft Communications Data Bill ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| E-Government Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Electronic Commerce Protection Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ESIGN Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Email Privacy Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Geolocation Privacy and Surveillance Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| High Performance Computing Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Information Technology Rules, 2021 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Internet Freedom and Nondiscrimination Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Internet Radio Equality Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Intimate Privacy Protection Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Investigatory Powers Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kids Off Social Media Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Section 117 of the Copyright Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Louisiana Software License Enforcement Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| National Information Infrastructure Protection Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| National Quantum Initiative Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OCILLA ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OPEN Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Online Safety Amendment (Social Media Minimum Age) Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Police and Justice Act 2006 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Protecting Children from Internet Pornographers Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Protecting Kids From Social Media Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Protection of Freedoms Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Russian Internet Restriction Bill ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SAFE For Kids Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SCOPE Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Social Media (Age-Restricted Users) Bill ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cyber Defamation Law ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spam Act 2003 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UETA ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Unlocking Consumer Choice and Wireless Competition Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Utah Social Media Regulation Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shine the Light law ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Internet Governance Policy Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CLASSICS Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Media Consumers' Rights Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EARN IT Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FOSTA-SESTA ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Internet Safety Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Music Modernization Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Parental Rights in Social Media Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Personal Data Privacy and Security Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RESTRICT Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ROSCA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Social Media Parental Notification Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TAKE IT DOWN Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Texas SB 2420 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Unlocking Technology Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Virginia Senate Bill 854 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Walker Montgomery Protecting Children Online Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Benjamin Franklin True Patriot Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cable Communications Policy Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CIPSEA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Daniel Anderl Judicial Security and Privacy Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Driver's Privacy Protection Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Electronic Surveillance Modernization Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Right to Financial Privacy Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Telephone Records and Privacy Protection Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Video Privacy Protection Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Interoperable Europe Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Political Advertising Regulation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EU Kids Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Datalagen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Data Protection (Jersey) Law ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LOPD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LOPDGDD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Conditional Access Directive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| InfoSoc Directive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| E-Money Directive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| European Electronic Communications Code ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Radio Equipment Directive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Universal Service Directive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Web Accessibility Directive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Medical Computer Crime Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Economic Espionage Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ley de Firma Digital ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Signature Regulations ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Laki vahvasta sähköisestä tunnistamisesta ja sähköisistä allekirjoituksista ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Codice dell'Amministrazione Digitale ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Electronic Documents Law ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Electronic Business and Electronic Signature Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ley 6/2020 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Qualified Electronic Signatures Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Electronic Transactions Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ley para el Reconocimiento de las Comunicaciones y Firmas Electrónicas ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Law on Electronic Information and Transactions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ley de Firmas y Certificados Digitales ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Electronic Communications and Transactions Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZertES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Law on Electronic Trust Services ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Electronic Communications Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Electronic Signatures Regulations 2002 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EU international calls regulation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Platform Work Directive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Law on Electronic Document and Digital Signature ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| American Innovation and Competitiveness Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Homeland Security Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Decreto 2628/02 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Decreto 724/06 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Decree 333 of 2014 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Belgian Signature Law ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Czech Act on Electronic Signatures ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Greek Presidential Decree 150/2001 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hungarian Act on Electronic Signatures ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lög um rafrænar undirskriftir ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lithuanian Law on Electronic Signature ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Legea semnăturii electronice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Slovak Act on Electronic Signature ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Law Concerning Electronic Signatures and Certification Services ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Law of Electronic Signatures ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Federal Law on Electronic Signature ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brooks Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Loi Informatique et Libertés ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hessian Data Protection Act | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Utah Digital Signature Act ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): COPPA (counts said leak, now off-by-one), Section 230 (counts said heisenbug, now npe), Information Technology Act (counts said npe, now race), Privacy Act of 1974 (counts said npe, now race), Data Act (counts said npe, now race), European Health Data Space (counts said leak, now heisenbug), Framework Directive (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-25 07:19 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/tech-law.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Hessian Data Protection Act; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/tech-law.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 191, pass B kept 219 of 1280 harvested lines |
| obvious coverage | PASS | 25/25 obvious answers accepted |
| head recall | PASS | head 24/27 well-known probe answers playable (89%, bar 80% for claude-sonnet-5-5); all depths 73/99 (74%); 0 Inbox-only, 26 added to the Inbox; misses: Telecommunications Act of 1996, FISA, NetzDG, UK GDPR, FCC Open Internet Order, PIPL, Terrorist Content Online Regulation, Free Flow of Non-Personal Data Regulation, ePrivacy Regulation, Cybersecurity Law of China, Platform-to-Business Regulation, Data Security Law of China ... (design/recall/tech-law-probe.md) |
| link coverage | PASS | 146/206 answers have an article (146 found now) (71%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 206 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 9 | 9 |
| Memory leak | 20 | 20 |
| Race condition | 48 | 48 |
| Heisenbug | 124 | 124 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 32.

Source gaps (report only, adopting a source is the owner's call): 26 listed answers the bank lacks; 11 proposed sources exist (design/source-audit/tech-law.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Hessian Data Protection Act**: first: Enacted in 1970 by the German state of Hesse, it is widely regarded as the world's first data protection law.
- **Works on my machine: none**: CFAA, Section 230 and CAN-SPAM Act are sincere, well-known answers, and no candidate has a nameable reputation as the in-joke or insider flex of this category.

Contenders:

- Bit Flip: Utah Digital Signature Act: first: Passed in 1995, Utah's Digital Signature Act is generally cited as the first digital signature law in the world.
- Bit Flip: Datalagen: first: Sweden's Datalagen of 1973 was the first national data protection law in the world.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## tech-law
_Name a piece of legislation about computers or the internet_

Works on my machine:
- [ ] CFAA
- [ ] Section 230
- [ ] CAN-SPAM Act
- [ ] other: 

Bit Flip:
- [ ] Datalagen
- [ ] Shine the Light law
- [ ] Louisiana Software License Enforcement Act
- [ ] Hessian Data Protection Act
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 27 |
| harvest | done | 21 |
| filter | done | 201 |
| compare | done | 0 |
| escalate | done | 22 |
| merge | done | 42 |
| aliases | done | 43 |
| recall | done | 109 |
| links | done | 0 |
| precision | done | 10 |
| search | done | 11 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-25 13:19 UTC (Sonnet; its 6 unsure to Opus, which answered 6; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (30): American Innovation and Competitiveness Act, Homeland Security Act, Decreto 2628/02, Decreto 724/06, Telecommunications Act of 1996, Foreign Intelligence Surveillance Act, NetzDG, FCC Open Internet Order, Personal Information Protection Law, Terrorist Content Online Regulation, Free Flow of Non-Personal Data Regulation, ePrivacy Regulation, Cybersecurity Law of the People's Republic of China, Platform-to-Business Regulation, Data Security Law of the People's Republic of China, Law Enforcement Directive, Directive on Attacks Against Information Systems, Enforcement Directive, American Privacy Rights Act, SB 1047, Lawful Access to Encrypted Data Act, Cybersecurity Act of 2012, Algorithmic Accountability Act, Online Harms Act, Save the Internet Act, Open App Markets Act, STOP CSAM Act, American Innovation and Choice Online Act, Consumer Privacy Protection Act, Article 13.
- Folded into an existing answer as an alias (1): UK GDPR -> GDPR.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/tech-law.md: 2.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
