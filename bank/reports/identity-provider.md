# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: single sign-on, SSO, identity, authentication, directory, LDAP, SAML.

## identity-provider

193 candidates; 152 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Authentic2 ⚠ counts said off-by-one | 264 | 31384 | 8189 | 1.00 | heisenbug | judge (override) | heisenbug | — |
| Kinde ⚠ counts said off-by-one | 9 | 23 | 457 | 0.97 | heisenbug | judge (override) | heisenbug | — |
| Google Sign-In | 8 | 22 | 279 | 0.97 | off-by-one | counts | off-by-one | — |
| Mozilla Persona ⚠ counts said npe | 0 | 29 | 278 | 0.80 | race | judge (override) | race | — |
| Microsoft account | 3 | 20 | 67 | 0.78 | npe | counts | npe | — |
| Active Directory | 0 | 81 | 28 | 0.64 | npe | counts | off-by-one | — |
| Apple Open Directory ⚠ counts said npe | 2 | 16 | 10 | 0.60 | race | judge (override) | race | — |
| Google Cloud Identity | 0 | 23 | 5 | 0.50 | leak | counts | race | — |
| Beyond Identity ⚠ counts said leak | 0 | 13 | 13 | 0.50 | heisenbug | judge (override) | heisenbug | — |
| Passage ⚠ counts said leak | 0 | 3 | 85 | 0.48 | heisenbug | judge (override) | heisenbug | — |
| Shibboleth | 0 | 19 | 3 | 0.45 | leak | counts | leak | — |
| Teleport | 0 | 7 | 14 | 0.44 | leak | counts | race | — |
| Globus Auth ⚠ counts said leak | 0 | 6 | 12 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| Apache Directory Server | 0 | 2 | 35 | 0.38 | leak | counts | race | — |
| Keycloak | 0 | 7 | 4 | 0.36 | npe | judge | npe | — |
| Cloud Identity Manager ⚠ counts said leak | 0 | 11 | 1 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| Microsoft Entra ID | 0 | 6 | 2 | 0.31 | off-by-one | judge | off-by-one | — |
| OpenStack Keystone | 1 | 1 | 7 | 0.29 | race | judge | race | — |
| Entrust IdentityGuard | 0 | 2 | 6 | 0.27 | race | judge | race | — |
| Dex | 0 | 1 | 10 | 0.25 | race | counts | heisenbug | — |
| Samba | 5 | 1 | 0 | 0.24 | leak | judge | leak | — |
| Apereo CAS | 0 | 3 | 2 | 0.24 | leak | judge | leak | — |
| FreeRADIUS | 0 | 3 | 2 | 0.24 | race | judge | race | — |
| Windows CardSpace | 0 | 4 | 1 | 0.24 | heisenbug | judge | heisenbug | — |
| Apache Fortress | 0 | 1 | 4 | 0.20 | heisenbug | judge | heisenbug | — |
| AWS IAM | 0 | 1 | 4 | 0.20 | npe | judge | npe | — |
| Network Information Service | 0 | 4 | 0 | 0.19 | leak | judge | leak | — |
| OpenLDAP | 0 | 3 | 0 | 0.16 | npe | judge | npe | — |
| Clever | 0 | 0 | 8 | 0.16 | race | judge | race | — |
| NetIQ eDirectory | 0 | 2 | 0 | 0.13 | race | judge | race | — |
| Ory | 0 | 0 | 5 | 0.13 | race | judge | race | — |
| Duo | 0 | 0 | 5 | 0.13 | npe | judge | npe | — |
| Okta | 0 | 0 | 4 | 0.11 | off-by-one | judge | off-by-one | — |
| Ganymede | 0 | 1 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| OpenAM | 0 | 1 | 0 | 0.08 | race | judge | race | — |
| Azure Access Control Service | 0 | 1 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| RACF | 0 | 1 | 0 | 0.08 | race | judge | race | — |
| BIG-IP Access Policy Manager | 0 | 1 | 0 | 0.08 | race | judge | race | — |
| CoSign | 0 | 0 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| uffd | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Sign in with Apple | 0 | 0 | 1 | 0.05 | off-by-one | judge | off-by-one | — |
| CILogon | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Clerk | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| CyberArk Identity | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| ESOE | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| LemonLDAP::NG | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| TrustBind | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Feide | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Auth0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Amazon Cognito ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| OneLogin ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ping Identity ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| FreeIPA ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AD FS ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Azure AD B2C ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Authentik ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Atlassian Crowd ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Asgardeo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BoxyHQ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Descope ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Duende IdentityServer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Frontegg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FusionAuth ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Logto ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Osso ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| United Effects ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WorkOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zitadel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Casdoor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ClassLink ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EGI Check-in ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| e-INFRA CZ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gen3 Fence ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Helmholtz AAI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Life Science Login ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LoginRadius ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ubuntu Single Sign On ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cidaas ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 389 Directory Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hesiod ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mandriva Directory Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NetInfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenDJ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oracle Internet Directory ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sun Java System Directory Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JOSSO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenAthens ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Transmit Security ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Identity Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM Tivoli Access Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM Tivoli Identity Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Imprivata ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MaXware ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenIDM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SAP NetWeaver Identity Management ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bitium ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Delinea ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Firebase Authentication ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| AWS IAM Identity Center ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MIT Kerberos ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Heimdal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cisco Identity Services Engine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Authelia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JumpCloud ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SailPoint ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Saviynt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stytch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SiteMinder ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OpenDS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oracle Unified Directory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oracle Identity Management ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM Tivoli Directory Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBM Enterprise Identity Mapping ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACF2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CA Directory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DirX Directory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Æ-DIR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Meerkat DSA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nexor Directory ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Distributed Access Control System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IceWall SSO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Janrain Federate SSO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SecureLogin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Univention Corporate Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WSO2 Identity Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ZXID ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gigya ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OneID ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 10Duke Identity Provider ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| adAS SSO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aerobase ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Afrilas ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Asimba ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AssureBridge SAMLConnect ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AuthStack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ceptor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cloud Federation Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cloudseal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Comfact IDP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Signicat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Corto ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DirX Access ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DualShield ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elastic SSO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Entrust GetAccess ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EmpowerID ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Evidian Web Access Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fluig Identity ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fugen Cloud ID Broker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GlobalSign SSO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gluu ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hitachi ID Identity and Access Management Suite ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VMware Workspace ONE Access ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ILANTUS Sign On Express ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Intel Cloud SSO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ilex Sign&go ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iSAML ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iWelcome ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OneGate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Open Select ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Optimal IdM VIS Federation Services ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oracle Identity Federation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Plurilock AI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PortalGuard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RSA Federated Identity ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SAASPASS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Safewhere Identify ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SATOSA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SecureAuth ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SecureSSO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SimpleSAMLphp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Smartsignin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SSO EasyConnect ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SSOGEN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Symlabs Federated Identity Suite ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Symplified ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tivoli Federated Identity Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TrustBuilder ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trustelem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| USP Secure Entry Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenConext ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| eduTEAMs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| samlidp.io ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SSOCircle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UnitedID ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Verizon Web Access Management ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MineID ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NFDI AAI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INDIGO IAM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Higgins ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StreetTalk | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Australian Access Federation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arcot A-OK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Beyond Identity (counts said leak, now heisenbug), Kinde (counts said off-by-one, now heisenbug), Passage (counts said leak, now heisenbug), Globus Auth (counts said leak, now heisenbug), Apple Open Directory (counts said npe, now race), Mozilla Persona (counts said npe, now race), Authentic2 (counts said off-by-one, now heisenbug), Cloud Identity Manager (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-25 07:02 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/identity-provider.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (StreetTalk; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/identity-provider.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 284, pass B kept 258 of 2143 harvested lines |
| obvious coverage | PASS | 20/20 obvious answers accepted |
| head recall | PASS | head 18/19 well-known probe answers playable (95%, bar 80% for claude-sonnet-5-5); all depths 64/79 (81%); 0 Inbox-only, 15 added to the Inbox; misses: Active Directory Lightweight Directory Services, Oracle Access Manager, SuperTokens, Google Cloud IAM, AWS Directory Service, Oracle Cloud IAM, IBM Cloud IAM, Alibaba Cloud RAM, Login with Amazon, Aruba ClearPass, Microsoft Network Policy Server, Cisco ACS ... (design/recall/identity-provider-probe.md) |
| link coverage | WARN | 43/188 answers have an article (43 found now) (23%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 188 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 9 | 9 |
| Memory leak | 15 | 15 |
| Race condition | 42 | 42 |
| Heisenbug | 116 | 116 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 23.

Source gaps (report only, adopting a source is the owner's call): 17 listed answers the bank lacks; 13 proposed sources exist (design/source-audit/identity-provider.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: StreetTalk**: first: StreetTalk, shipped with Banyan VINES in the mid-1980s, was one of the first enterprise-wide distributed directory services, years before Novell Directory Services and Active Directory.
- **Works on my machine: none**: No answer has a nameable reputation as the show-off or joke pick: Keycloak, OpenLDAP, FreeIPA and Zitadel are sincere answers, and Shibboleth is mostly typed by people who simply run it.

Contenders:

- Bit Flip: Hesiod: oddity: Hesiod, from MIT's Project Athena, stored user and group information in DNS, and DNS still defines a special class, HS, for it.
- Bit Flip: Mozilla Persona: cautionary: Mozilla Persona tried to replace site passwords with browser-based email identity, and Mozilla shut it down on 30 November 2016 after it failed to gain adoption.
- Works on my machine: Network Information Service: A Unix veteran might type it to recall that it was Sun's Yellow Pages, renamed over a trademark, with the yp commands still carrying the old name.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## identity-provider
_Name an enterprise identity, directory or single sign-on software product or service (not a protocol)_

Works on my machine:
- [ ] Keycloak
- [ ] Shibboleth
- [ ] FreeIPA
- [ ] OpenLDAP
- [ ] ZITADEL
- [ ] other: 

Bit Flip:
- [ ] Hesiod
- [ ] NetInfo
- [ ] CoSign
- [ ] StreetTalk
- [ ] Meerkat DSA
- [ ] ZXID
- [ ] Æ-DIR
- [ ] ACF2
- [ ] LemonLDAP::NG
- [ ] SATOSA
- [ ] SSOCircle
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 22 |
| harvest | done | 2 |
| filter | done | 129 |
| compare | done | 0 |
| escalate | done | 20 |
| merge | done | 34 |
| aliases | done | 46 |
| recall | done | 86 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 5 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-25 13:18 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (23): MineID, NFDI AAI, Higgins, Windows CardSpace, Australian Access Federation, Arcot A-OK, Active Directory Lightweight Directory Services, Oracle Access Manager, SuperTokens, Google Cloud IAM, AWS Directory Service, Oracle Cloud Infrastructure IAM, IBM Cloud IAM, Alibaba Cloud Resource Access Management, Login with Amazon, Aruba ClearPass, Network Policy Server, Cisco Secure Access Control Server, RSA ID Plus, One Identity, Omada Identity, Silverfort, Apache Syncope.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/identity-provider.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
