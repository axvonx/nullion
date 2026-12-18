# Scope: Name a payment system
id: payment-system · by: claude (draft: the owner may veto any line)
source kinds: papers

A named system, network, protocol, scheme or platform that moves money or authorises, clears or settles payments between parties, in software or in the real world: card networks, bank transfer rails, real-time payment schemes, wallets, processors and gateways, and open-source payment software. It is the system or scheme itself, as experts name it in docs, standards, papers or codebases. Not only modern or Western ones, and not only software.

## Sub-kinds
- card networks and schemes: Visa, Mastercard, American Express, Discover, UnionPay, JCB, RuPay, Mir, Interac
- bank transfer and clearing rails: ACH, SEPA, SWIFT, Fedwire, CHIPS, CHAPS, BACS, TARGET2, Zengin, CNAPS
- real-time and instant payment schemes: FedNow, Faster Payments, UPI, Pix, SEPA Instant, RTP, PayNow, M-Pesa, iDEAL
- wallets and mobile payments: PayPal, Apple Pay, Google Pay, Alipay, WeChat Pay, Venmo, Cash App, Samsung Pay
- processors, gateways and platforms: Stripe, Adyen, Square, Braintree, Worldpay, Authorize.Net, Klarna
- open-source and self-hosted payment software: Hyperswitch, Kill Bill, Open Payments, Interledger, GNU Taler, BTCPay Server
- historical and digital cash schemes: DigiCash (ecash), Mondex, CyberCash, First Virtual, Millicent, Octopus, Diners Club
- standards and protocols: EMV, 3-D Secure, ISO 20022, ISO 8583, PCI DSS's ecosystem schemes, SET, Open Banking, PSD2

## In
- Any country, era or medium: a scheme, rail, network or platform counts whether it is run by a bank, central bank, company or open-source project.
- Payment protocols and standards that define how a payment is made or cleared (EMV, 3-D Secure, ISO 8583, SET).
- A payment protocol stays in when it settles in a cryptocurrency or stablecoin (x402): the Out rule below is about currencies and chains, not protocols layered over them (owner, 2026-12-18).
- A system by its brand or project name when that is how people say it (Stripe, PayPal, Taler).
- Central bank digital currencies and public payment infrastructure (e-CNY, TIPS, Fedwire).
- Proposed or research payment systems named in papers (Chaumian ecash, Millicent, PayWord).

## Out
- Cryptocurrencies and blockchain networks (Bitcoin, Lightning, Stellar, XRP Ledger): the owner rejected cryptocurrency as a category ("fluctuates too much"), so they stay out here too.
- Individual merchants, banks and issuers as such (Chase, Barclays, Amazon): the system is Visa, not the bank that issues Visa cards. A bank's own named payment product is in.
- Individual cards, accounts or transactions, and per-instance identifiers (a card number, a wallet address, a transaction ID).
- API calls, SDK functions and config symbols (stripe.charges.create, PaymentIntent, STRIPE_API_KEY).
- Currencies and units of account as such (dollar, euro, yen). Currencies are never in.
- Payment methods as generic categories (credit card, cheque, cash, bank transfer): name the scheme, not the category.
- Point-of-sale hardware and terminals (Verifone VX520, Ingenico Move/5000) unless the name is of a payment scheme.
- Accounting, billing and invoicing software that does not move or settle money (QuickBooks, Xero).
- Fraud-detection and payment-adjacent services (Stripe Radar, Plaid) that do not themselves move or settle money.

## Examples
- off-by-one: Visa, Mastercard, PayPal, SWIFT
- npe: Stripe, Apple Pay, ACH, Alipay, Venmo, SEPA
- leak: UPI, Fedwire, Pix, Square, EMV
- race: Faster Payments, M-Pesa, Interledger, Klarna, ISO 8583, TARGET2
- heisenbug: Mondex, CyberCash, PayWord, GNU Taler, Zengin, Millicent
