# Scoring: identity-provider (Name an enterprise identity, directory or single sign-on software product or service (not a protocol))

210 answers (Bit Flip and Works on my machine left out); 10 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 4 (2%) | 4 | 0 |
| npe | 31 (15%) | 26 | 0 |
| leak | 30 (14%) | 31 | 0 |
| race | 9 (4%) | 15 | 0 |
| heisenbug | 136 (65%) | 134 | 0 |

Same tier as today: 198/210 (94%).

## Off-by-one (4)

AWS IAM 5.0* [3235c 5818q 0f 0s 0p], Active Directory 5.0 [7948c 28074q 0f 0s 0p], Google Sign-In 4.5 [4162c 5579q 0f 0s 0p], Microsoft Entra ID 4.4 [3411c 18931q 0f 0s 0p]

## Null pointer exception (31)

Okta 4.2 [0c 1731q 1f 0s 0p], Auth0 4.2 [0c 3217q 3f 0s 0p], Firebase Authentication 4.0* [0c 143268q 0f 0s 0p], Amazon Cognito 3.6 [0c 7314q 0f 0s 0p], Duo 3.6 [0c 23q 0f 0s 0p], OneLogin 3.3 [362c 470q 0f 0s 0p], AWS IAM Identity Center 3.2 [0c 78q 0f 0s 0p], AD FS 3.1 [0c 2454q 0f 0s 0p], Keycloak 3.0 [2897c 7951q 7f 38734s 0p], Microsoft account 3.0* [2062c 513q 0f 0s 0p], Sign in with Apple 3.0* [116c 417q 0f 0s 0p], Login with Amazon 3.0* [0c 52q 0f 0s 0p], Azure AD B2C 2.9 [0c 6025q 0f 0s 0p], Ping Identity 2.9 [1431c 308q 1f 0s 0p], OpenLDAP 2.8 [731c 3625q 53f 0s 0p], Google Cloud Identity 2.6 [0c 125q 0f 0s 0p], Samba 2.4 [2828c 472q 43f 0s 0p], FreeIPA 2.4 [1134c 406q 8f 0s 0p], SailPoint 2.4 [0c 59q 0f 0s 0p], MIT Kerberos 2.3 [8365c 148q 45f 0s 0p], SiteMinder 2.3 [0c 265q 0f 0s 0p], Google Cloud IAM 2.3 [0c 709q 0f 0s 0p], JumpCloud 2.2 [0c 0q 0f 0s 0p], Clerk 2.2 [0c 0q 3f 0s 0p], Kinde 2.1 [0c 0q 0f 0s 0p], AWS Directory Service 2.1 [0c 41q 0f 0s 0p], Oracle Identity Management 2.1 [0c 0q 0f 0s 0p], IBM Cloud IAM 2.1 [0c 9q 0f 0s 0p], Active Directory Lightweight Directory Services 2.1 [0c 0q 0f 0s 0p], Network Information Service 2.0 [437c 18q 0f 0s 0p], Authelia 1.4 [0c 0q 7f 30007s 0p]^

## Memory leak (30)

Duende IdentityServer 2.0 [0c 5417q 0f 0s 0p], Atlassian Crowd 1.9 [0c 91q 1f 0s 0p], Dex 1.8 [0c 0q 2f 11339s 0p], CyberArk Identity 1.8 [0c 54q 0f 0s 0p], IBM Tivoli Identity Manager 1.8 [54c 48q 0f 0s 0p], Supabase Auth 1.8 [0c 1749q 4f 4513s 0p], WSO2 Identity Server 1.8 [0c 12437q 0f 0s 0p], SimpleSAMLphp 1.7 [0c 375q 3f 0s 0p], FreeRADIUS 1.7 [446c 911q 27f 2678s 0p], NetIQ eDirectory 1.7 [333c 61q 0f 0s 0p], FusionAuth 1.7 [0c 149q 0f 0s 0p], OpenAM 1.6 [255c 649q 1f 0s 0p], Apache Directory Server 1.6 [178c 288q 4f 0s 0p], OpenStack Keystone 1.5 [0c 69q 3f 723s 0p], 389 Directory Server 1.4 [499c 59q 2f 0s 0p], Zitadel 1.4 [0c 0q 3f 15911s 0p], Mozilla Persona 1.3 [167c 37q 0f 0s 0p], Apple Open Directory 1.3 [266c 99q 0f 0s 0p], Ory 1.3 [0c 107q 3f 17740s 0p], Janrain Federate SSO 1.3 [0c 139q 0f 0s 0p], Azure Access Control Service 1.2 [29c 35q 0f 0s 0p], Gigya 1.2 [282c 169q 0f 0s 0p], OpenIDM 1.2 [48c 33q 0f 0s 0p], JOSSO 1.1 [27c 70q 0f 0s 0p], OpenDJ 1.1 [126c 206q 1f 0s 0p], Casdoor 1.0 [0c 0q 1f 15166s 0p], CoSign 0.9 [0c 0q 17f 6566s 0p], Ganymede 0.9 [0c 52q 0f 0s 0p], Gluu 0.9 [0c 46q 0f 0s 0p], OpenDS 0.9 [0c 89q 0f 0s 0p]

## Race condition (9)

Shibboleth 1.9 [1501c 0q 2f 0s 0p], Oracle Access Manager 1.8 [0c 13q 0f 0s 0p], Delinea 1.8 [409c 18q 0f 0s 0p], Teleport 1.6 [0c 22q 9f 0s 0p], RACF 1.3 [0c 13q 0f 0s 0p], Windows CardSpace 1.1 [89c 15q 0f 0s 0p], Asgardeo 0.9 [0c 25q 0f 0s 0p], Heimdal 0.9 [0c 14q 22f 0s 0p], Apache Syncope 0.5 [0c 21q 0f 0s 0p]

## Heisenbug (136)

Microsoft Identity Manager 1.9 [125c 0q 0f 0s 0p], Cisco Identity Services Engine 1.9 [0c 0q 0f 0s 0p], Cisco Secure Access Control Server 1.9 [0c 0q 0f 0s 0p], Descope 1.9 [0c 0q 1f 0s 0p], Oracle Cloud Infrastructure IAM 1.9 [0c 0q 0f 0s 0p], One Identity 1.9 [0c 0q 0f 0s 0p], Apereo CAS 1.8 [768c 3q 0f 0s 0p], VMware Workspace ONE Access 1.8 [0c 0q 0f 0s 0p], DirX Access 1.8 [0c 0q 0f 0s 0p], IBM Tivoli Access Manager 1.7 [67c 0q 0f 0s 0p], Network Policy Server 1.6 [0c 3q 0f 0s 0p], BIG-IP Access Policy Manager 1.6 [0c 0q 0f 0s 0p], Aruba ClearPass 1.6 [0c 0q 0f 0s 0p], Entrust IdentityGuard 1.6 [0c 0q 0f 0s 0p], Imprivata 1.5 [497c 0q 0f 0s 0p], ClassLink 1.5 [0c 0q 0f 0s 0p], Oracle Internet Directory 1.5 [14c 3q 0f 0s 0p], WorkOS 1.5 [0c 0q 0f 0s 0p], Saviynt 1.5 [0c 0q 0f 0s 0p], Authentik 1.4 [0c 0q 2f 0s 0p], Stytch 1.4 [0c 7q 0f 0s 0p], SAP NetWeaver Identity Management 1.4 [0c 0q 0f 0s 0p], RSA Federated Identity 1.4 [0c 0q 0f 0s 0p], IBM Tivoli Directory Server 1.4 [0c 0q 0f 0s 0p], LoginRadius 1.4 [0c 9q 0f 0s 0p], SecureAuth 1.4 [0c 0q 0f 0s 0p], Sun Java System Directory Server 1.3 [41c 0q 0f 0s 0p], Logto 1.3 [0c 0q 0f 0s 0p], Beyond Identity 1.3 [0c 0q 2f 0s 0p], Oracle Unified Directory 1.2 [0c 0q 0f 0s 0p], SSO EasyConnect 1.2 [0c 0q 2f 0s 0p], RSA ID Plus 1.2 [0c 0q 0f 0s 0p], Oracle Identity Federation 1.2 [0c 0q 0f 0s 0p], Silverfort 1.2 [0c 0q 0f 0s 0p], SuperTokens 1.2 [0c 7q 0f 0s 0p], Symplified 1.2 [0c 0q 0f 0s 0p], DirX Directory 1.1 [0c 0q 0f 0s 0p], Univention Corporate Server 1.1 [0c 2q 0f 0s 0p], NetInfo 1.1 [40c 0q 2f 0s 0p], CA Directory 1.1 [0c 0q 0f 0s 0p], OpenAthens 1.1 [359c 0q 0f 0s 0p], cidaas 1.1 [0c 0q 0f 0s 0p], OneID 1.0 [0c 0q 0f 0s 0p], Hesiod 1.0 [0c 0q 8f 22s 0p], Entrust GetAccess 1.0 [0c 0q 0f 0s 0p], Bitium 1.0 [73c 0q 0f 0s 0p], SecureLogin 1.0 [0c 0q 0f 0s 0p], Transmit Security 1.0 [302c 0q 0f 0s 0p], Tivoli Federated Identity Manager 1.0 [0c 0q 0f 0s 0p], Clever 1.0* [0c 0q 0f 0s 0p], Ubuntu Single Sign On 1.0 [73c 0q 0f 0s 0p], Passage 1.0 [0c 0q 1f 0s 0p], CILogon 1.0 [0c 0q 0f 0s 0p], ACF2 1.0 [0c 0q 0f 0s 0p], EmpowerID 1.0 [0c 0q 0f 0s 0p], LemonLDAP::NG 1.0 [0c 0q 3f 0s 0p], OpenConext 0.9 [0c 0q 0f 0s 0p], Open Select 0.9 [0c 0q 0f 0s 0p], Trustelem 0.9 [0c 0q 0f 0s 0p], Frontegg 0.9 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
