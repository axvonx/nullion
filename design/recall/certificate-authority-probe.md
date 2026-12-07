# Head-recall probe: certificate-authority (Name a certificate authority)

Head (16 probe answers with >= 1000 monthly Wikipedia views; probe written by claude-sonnet-5-5): 81% playable, bar 80%. All depths: 23 of 57 real probe answers are playable (40%); 0 only in the Inbox; 34 new ones added to the Inbox; 0 probe answers judged not members (out of scope or not real).

## Misses by sub-kind
- Brand aliases of included CAs: ZeroSSL, PositiveSSL, TrustAsia
- Cloud-provider and tech-company CAs: Microsoft
- Current public CAs: SSL.com, Buypass, Actalis, HARICA, Microsec, D-Trust, Telia
- Distrusted or removed CAs: CNNIC, Camerfirma, Certinomis, TurkTrust, e-Tugra, India CCA, NetLock
- Government and national CAs: SwissSign, Telekom Security, FNMT-RCM, Certipost, Chunghwa Telecom, Government of Taiwan GRCA, Hongkong Post, Kamu SM, ACCV
- Renamed and acquired CAs: RapidSSL, QuoVadis, Baltimore CyberTrust, USERTrust, AddTrust, Trustwave, Digital Signature Trust

## Inbox only (rejected in play until promoted)

## Judged
- SSL.com (×1): **to the Inbox** as SSL.com (leak): SSL.com is a public CA with roots in the Mozilla program.
- Buypass (×1): **to the Inbox** as Buypass (race): Norwegian public CA with Mozilla-included roots, listed in the scope.
- Actalis (×1): **to the Inbox** as Actalis (race): Italian public CA with Mozilla-included roots, listed in the scope.
- HARICA (×1): **to the Inbox** as HARICA (race): Greek academic public CA with Mozilla-included roots.
- Microsec (×1): **to the Inbox** as Microsec (heisenbug): Hungarian public CA with Mozilla-included roots.
- D-Trust (×1): **to the Inbox** as D-Trust (heisenbug): Bundesdruckerei's German public CA with Mozilla-included roots.
- Telia (×1): **to the Inbox** as Telia (heisenbug): Telia Company (TeliaSonera) operates a publicly trusted CA with included roots.
- Microsoft (×1): **to the Inbox** as Microsoft (leak): Microsoft runs public-trust roots; accepted as an alias for those, not AD CS.
- SwissSign (×1): **to the Inbox** as SwissSign (race): Swiss public CA with Mozilla-included roots, listed in the scope.
- Telekom Security (×1): **to the Inbox** as Telekom Security (heisenbug): Deutsche Telekom Security (T-TeleSec) operates publicly trusted roots.
- FNMT-RCM (×1): **to the Inbox** as FNMT-RCM (heisenbug): Spanish national mint's public CA, listed in the scope.
- Certipost (×1): **to the Inbox** as Certipost (heisenbug): Belgian public CA, listed in the scope.
- Chunghwa Telecom (×1): **to the Inbox** as Chunghwa Telecom (heisenbug): Taiwanese telecom with a public root in Mozilla's list, listed in the scope.
- Government of Taiwan GRCA (×1): **to the Inbox** as Government of Taiwan GRCA (heisenbug): Taiwan's government root CA, listed in the scope.
- Hongkong Post (×1): **to the Inbox** as Hongkong Post (heisenbug): Hong Kong Post's e-Cert root is in the Mozilla included list.
- Kamu SM (×1): **to the Inbox** as Kamu SM (heisenbug): Turkish government public CA with Mozilla-included roots.
- ACCV (×1): **to the Inbox** as ACCV (heisenbug): Valencian public CA (Agència de Tecnologia i Certificació Electrònica) with Mozilla-included roots.
- RapidSSL (×1): **to the Inbox** as RapidSSL (leak): Brand of DigiCert/Symantec, listed in the scope.
- QuoVadis (×1): **to the Inbox** as QuoVadis (race): Public CA now owned by DigiCert, with included roots.
- Baltimore CyberTrust (×1): **to the Inbox** as Baltimore CyberTrust (race): Well-known root CA, now operated under DigiCert.
- USERTrust (×1): **to the Inbox** as USERTrust (race): Public root CA brand now operated by Sectigo.
- AddTrust (×1): **to the Inbox** as AddTrust (race): Former public CA whose root is now under Sectigo.
- Trustwave (×1): **to the Inbox** as Trustwave (race): Public CA once in Mozilla's list, later removed.
- Digital Signature Trust (×1): **to the Inbox** as Digital Signature Trust (heisenbug): Former name of the CA that became IdenTrust, with a historic trusted root.
- CNNIC (×1): **to the Inbox** as CNNIC (heisenbug): Chinese CA distrusted by Mozilla, listed in the scope.
- Camerfirma (×1): **to the Inbox** as Camerfirma (heisenbug): Spanish public CA whose roots were distrusted by Mozilla and Chrome in 2021.
- Certinomis (×1): **to the Inbox** as Certinomis (heisenbug): French CA (La Poste group) whose roots were removed from Mozilla in 2019.
- TurkTrust (×1): **to the Inbox** as TurkTrust (heisenbug): Turkish CA that misissued intermediate certificates in 2013 and was later removed from root programs.
- e-Tugra (×1): **to the Inbox** as e-Tugra (heisenbug): Turkish CA distrusted by Mozilla and others in 2023 after security failings.
- India CCA (×1): **to the Inbox** as India CCA (heisenbug): India's Controller of Certifying Authorities root, whose intermediates were involved in the 2014 misissuance and was restricted by Chrome and Mozilla.
- NetLock (×1): **to the Inbox** as NetLock (race): Hungarian public CA with roots in the Mozilla included list.
- ZeroSSL (×1): **to the Inbox** as ZeroSSL (race): Public TLS CA brand (operated by apilayer/HID, issuing under Sectigo and its own roots).
- PositiveSSL (×1): **to the Inbox** as PositiveSSL (leak): Comodo/Sectigo retail brand of DV certificates, accepted as a brand alias.
- TrustAsia (×1): **to the Inbox** as TrustAsia (race): Chinese public CA with roots in Mozilla/CCADB, also issuing DigiCert-branded certificates.

## Covered
- Let's Encrypt
- DigiCert
- GoDaddy
- Sectigo
- GlobalSign
- Entrust
- IdenTrust
- Certum
- Google Trust Services
- Amazon Trust Services
- VeriSign
- Comodo
- Thawte
- GeoTrust
- Network Solutions
- Starfield Technologies
- Symantec
- DigiNotar
- StartCom
- WoSign
- TrustCor
- Norton SSL
- AWS Certificate Manager
