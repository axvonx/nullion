# Scope: Name an enterprise identity, directory or single sign-on software product or service (not a protocol)
id: identity-provider · by: claude (draft: the owner may veto any line)

A named product, project or hosted service that stores identities, authenticates users for other systems, provides single sign-on or federation, or manages identity and access. It may be commercial or open source, self-hosted or cloud, current or discontinued. It covers workforce and customer identity, developer auth services, and the Google, Microsoft and Apple sign-in services. Protocols and standards do not count, but named products that implement them do.

## Sub-kinds
- directory services and servers: Active Directory, OpenLDAP, 389 Directory Server, Apache Directory Server, Novell eDirectory, OpenDJ, Oracle Internet Directory, Apple Open Directory, NIS
- workforce identity, SSO and federation: Okta, Microsoft Entra ID, Ping Identity, OneLogin, JumpCloud, AD FS, Shibboleth, Apereo CAS, SiteMinder, Keycloak, Authentik, Authelia, Dex
- hosted developer auth and customer identity (CIAM): Auth0, Firebase Auth, Amazon Cognito, Clerk, Stytch, FusionAuth, Zitadel, Ory
- cloud identity and IAM services: AWS IAM, AWS IAM Identity Center, Google Cloud Identity
- vendor sign-in services: Google Sign-In, Microsoft account, Sign in with Apple
- authentication servers and identity domains: FreeIPA, Samba AD DC, MIT Kerberos, Heimdal, FreeRADIUS, Cisco ISE
- identity governance and MFA with SSO or directory features: SailPoint, Saviynt, Duo, CyberArk Identity

## In
- A product that implements a protocol, under its product name: MIT Kerberos, OpenLDAP, FreeRADIUS.
- Google Sign-In, Google Account and bare "Google" are one answer. Google Cloud Identity is a separate one.
- Microsoft account (a separate answer from Entra ID).
- Apple ID, Apple Account and Sign in with Apple are one answer.
- Firebase Auth, Amazon Cognito, Clerk, Stytch, FusionAuth and Auth0.
- Azure AD, Azure Active Directory and Microsoft Entra ID are one answer, separate from on-premises Active Directory.
- A vendor-only name stands for its identity product: Okta, Ping.
- "CAS" counts as Apereo CAS.
- Duo, and any PAM or MFA vendor's product that ships SSO or directory features.

## Out
- Protocols and standards, with a "that's a protocol" message: Kerberos, LDAP, SAML, OAuth, OpenID, OpenID Connect, RADIUS, TACACS+, SCIM, FIDO2, WebAuthn, X.500.
- Facebook Login and other social network logins (GitHub, X, LinkedIn), with a "social login doesn't count" message.
- Platform and game accounts: Steam, PlayStation Network, Nintendo Account.
- Password managers: 1Password, Bitwarden, LastPass.
- Standalone MFA hardware, tokens and code apps: YubiKey, RSA SecurID tokens, Google Authenticator.
- Government eID and national sign-in schemes: Login.gov, Aadhaar.
- PAM, secrets and MFA products with no SSO or directory features: HashiCorp Vault.
- Auth libraries and framework modules: Passport.js, NextAuth, Spring Security, Devise, PAM.
- Client agents, sync tools and auth proxies: SSSD, Entra Connect, oauth2-proxy.

## Examples
- off-by-one: Active Directory, Okta, Auth0, Google Sign-In, Entra ID
- npe: Keycloak, OpenLDAP, Firebase Auth, Amazon Cognito, Duo
- leak: OneLogin, Ping Identity, FreeIPA, Shibboleth, AD FS
- race: Authentik, Authelia, JumpCloud, FreeRADIUS, SailPoint
- heisenbug: Dex, Zitadel, 389 Directory Server, SiteMinder, OpenDJ
