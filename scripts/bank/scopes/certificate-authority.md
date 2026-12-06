# Scope: Name a certificate authority
id: certificate-authority · by: claude (draft: the owner may veto any line)

A public TLS certificate authority or CA brand: an organization whose root is in the Mozilla/CCADB included-roots list, or was once trusted there and has since been removed or distrusted. Current, renamed and distrusted CAs all count, and former names, brand names and parent-company names are accepted as aliases of the operating CA. Certificate standards, PKI software and private enterprise CAs do not count.

## Sub-kinds
- Current public CAs: organizations with roots in the Mozilla/CCADB included-roots list (Let's Encrypt/ISRG, DigiCert, Sectigo, GlobalSign, Entrust, GoDaddy, IdenTrust, Buypass, Actalis, Certum)
- Cloud-provider and tech-company CAs: companies that run their own trusted roots (Google Trust Services, Amazon Trust Services, Microsoft's public PKI roots)
- Government and national CAs: public-trust CAs run by states or national bodies (Government of Taiwan GRCA, FNMT-RCM of Spain, Certipost, Chunghwa Telecom, SwissSign)
- Renamed and acquired CAs: former names kept as aliases (Comodo CA now Sectigo, VeriSign now Symantec then DigiCert, Thawte, GeoTrust, RapidSSL, Network Solutions)
- Distrusted or removed CAs: once trusted, later removed from root programs (DigiNotar, StartCom, WoSign, Symantec, TrustCor, CNNIC)
- Brand aliases of included CAs: retail or product brands that issue under another CA's root (Norton SSL, Amazon/AWS Certificate Manager)

## In
- CAs in the Mozilla/CCADB included-roots list, and formerly trusted removed CAs (DigiNotar, StartCom, WoSign, Symantec), under their current, former and parent-company names.
- Brand aliases of included CAs: Norton SSL, Thawte, GeoTrust and RapidSSL under DigiCert or Symantec; Comodo under Sectigo; Amazon and AWS Certificate Manager under Amazon Trust Services; Google Trust Services.
- Norton: accepted only as a brand alias of Symantec/DigiCert (Norton SSL), not as the antivirus company.
- Amazon: accepted as an alias of Amazon Trust Services.
- Google: accepted as an alias of Google Trust Services.
- Microsoft: accepted only for its public-trust roots, not for AD CS.
- Specific roots or intermediates (ISRG Root X1) are not answers themselves, but are accepted as an alias mapping to the operating CA (ISRG, Let's Encrypt).

## Out
- Private or enterprise CA software and instances (Microsoft AD CS, EJBCA, HashiCorp Vault, step-ca): they are not publicly trusted.
- CDN or hosting resellers that do not operate their own trusted root (Cloudflare, cPanel), unless the answer bank decides to credit them as aliases of their issuing CA.
- Certificate standards and formats (X.509, PKCS#12, ACME, OCSP).
- PKI software and clients (OpenSSL, certbot, cert-manager).
- Specific root or intermediate certificate names as stand-alone answers (ISRG Root X1).
- Private, internal or self-signed CAs of a company, school or lab.

## Examples
- off-by-one: Let's Encrypt, DigiCert, GlobalSign, Sectigo, GoDaddy
- npe: VeriSign, Comodo, Entrust, Thawte, GeoTrust, Google Trust Services
- leak: StartCom, WoSign, Symantec, RapidSSL, Amazon Trust Services, IdenTrust
- race: DigiNotar, Buypass, SwissSign, Certum, Actalis, Network Solutions
- heisenbug: TrustCor, CNNIC, Certipost, FNMT-RCM, Chunghwa Telecom
