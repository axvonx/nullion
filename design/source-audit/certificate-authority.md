# Source audit: certificate-authority (Name a certificate authority)

Status draft, 22 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Government and national CAs · ~0 in bank · 9 verified missing

Missing: SwissSign, Telekom Security, FNMT-RCM, Certipost, Chunghwa Telecom, Government of Taiwan GRCA, Hongkong Post, Kamu SM, ACCV

- ✓ url `https://wiki.mozilla.org/CA/Included_Certificates`: HTTP 200, 22167 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ wiki `Category:Certificate authorities`: 28 entries, 16 already in the bank, 12 new, 57% of it already in the tiers. New: CA/Browser Forum, CAcert, Certificate Authority Security Council, Certificate authority, Echoworx, Gen Digital, Licentiate certificate, Offline root certificate authority, RSA Security, Trustico

## Current public CAs · ~8 in bank · 7 verified missing

Missing: SSL.com, Buypass, Actalis, HARICA, Microsec, D-Trust, Telia

- ✓ url `https://wiki.mozilla.org/CA/Included_Certificates`: HTTP 200, 22167 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ wiki `Category:Certificate authorities`: 28 entries, 16 already in the bank, 12 new, 57% of it already in the tiers. New: CA/Browser Forum, CAcert, Certificate Authority Security Council, Certificate authority, Echoworx, Gen Digital, Licentiate certificate, Offline root certificate authority, RSA Security, Trustico

## Renamed and acquired CAs · ~6 in bank · 7 verified missing

Missing: RapidSSL, QuoVadis, Baltimore CyberTrust, USERTrust, AddTrust, Trustwave, Digital Signature Trust

- ✓ wiki `Category:Certificate authorities`: 28 entries, 16 already in the bank, 12 new, 57% of it already in the tiers. New: CA/Browser Forum, CAcert, Certificate Authority Security Council, Certificate authority, Echoworx, Gen Digital, Licentiate certificate, Offline root certificate authority, RSA Security, Trustico
- ✓ url `https://wiki.mozilla.org/CA/Included_Certificates`: HTTP 200, 22167 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Distrusted or removed CAs · ~5 in bank · 7 verified missing

Missing: CNNIC, Camerfirma, Certinomis, TurkTrust, e-Tugra, India CCA, NetLock

- ✗ url `https://wiki.mozilla.org/CA/Removed_CAs`: HTTPError: HTTP Error 404: Not Found
- ✓ wiki `Category:Certificate authorities`: 28 entries, 16 already in the bank, 12 new, 57% of it already in the tiers. New: CA/Browser Forum, CAcert, Certificate Authority Security Council, Certificate authority, Echoworx, Gen Digital, Licentiate certificate, Offline root certificate authority, RSA Security, Trustico

## Brand aliases of included CAs · ~2 in bank · 3 verified missing

Missing: ZeroSSL, PositiveSSL, TrustAsia

- ✓ url `https://www.amazontrust.com/repository/`: HTTP 200, 380800 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ wiki `Category:Certificate authorities`: 28 entries, 16 already in the bank, 12 new, 57% of it already in the tiers. New: CA/Browser Forum, CAcert, Certificate Authority Security Council, Certificate authority, Echoworx, Gen Digital, Licentiate certificate, Offline root certificate authority, RSA Security, Trustico

## Cloud-provider and tech-company CAs · ~2 in bank · 1 verified missing

Missing: Microsoft

- ✓ url `https://pki.goog/repository/`: HTTP 200, 33422 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://www.amazontrust.com/repository/`: HTTP 200, 380800 bytes, naming 1 of the missing (Microsoft): needs fetching (fetch-references.py) and an extract
