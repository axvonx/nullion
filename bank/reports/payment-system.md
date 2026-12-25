# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: payment.

## payment-system

437 candidates; 381 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| SET ⚠ counts said npe | 0 | 33 | 573 | 0.80 | race | judge (override) | race | — |
| MONEI ⚠ counts said npe | 0 | 41 | 157 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Balanced ⚠ counts said npe | 0 | 25 | 196 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Link ⚠ counts said npe | 0 | 13 | 79 | 0.67 | race | judge (override) | race | — |
| Optimal Payments ⚠ counts said leak | 0 | 12 | 11 | 0.51 | heisenbug | judge (override) | heisenbug | — |
| Alipay | 0 | 7 | 13 | 0.46 | leak | counts | npe | — |
| SUM ⚠ counts said leak | 0 | 2 | 49 | 0.44 | heisenbug | judge (override) | heisenbug | — |
| UPI | 0 | 6 | 9 | 0.42 | leak | judge | leak | — |
| Venmo | 0 | 7 | 5 | 0.40 | npe | judge | npe | — |
| PayPal | 0 | 4 | 9 | 0.38 | off-by-one | judge | off-by-one | — |
| PSD2 | 0 | 7 | 2 | 0.34 | leak | judge | leak | — |
| Visa ⚠ counts said leak | 0 | 2 | 10 | 0.32 | off-by-one | judge (override) | off-by-one | — |
| CHIPS | 0 | 3 | 6 | 0.32 | race | judge | race | — |
| Heartland Payment Systems | 0 | 2 | 9 | 0.32 | race | judge | race | — |
| Apple Pay | 0 | 4 | 3 | 0.31 | npe | judge | npe | — |
| Adyen | 0 | 2 | 6 | 0.29 | npe | judge | npe | — |
| Square | 0 | 1 | 10 | 0.27 | race | counts | leak | — |
| WeChat Pay | 0 | 2 | 4 | 0.26 | npe | judge | npe | — |
| SEPA | 0 | 4 | 1 | 0.25 | npe | judge | npe | — |
| iDEAL | 0 | 0 | 23 | 0.25 | race | counts | race | — |
| TrustPay | 0 | 2 | 3 | 0.24 | heisenbug | judge | heisenbug | — |
| Interledger | 0 | 2 | 3 | 0.24 | race | judge | race | — |
| Google Pay | 0 | 1 | 5 | 0.23 | npe | judge | npe | — |
| New Payments Platform | 0 | 2 | 2 | 0.22 | race | judge | race | — |
| Plus | 0 | 0 | 14 | 0.21 | heisenbug | counts | race | — |
| ISO 20022 | 0 | 1 | 4 | 0.21 | race | judge | race | — |
| SWIFT | 0 | 1 | 4 | 0.21 | off-by-one | judge | off-by-one | — |
| STAR | 0 | 0 | 12 | 0.20 | heisenbug | counts | heisenbug | — |
| SecurePay | 0 | 2 | 1 | 0.19 | heisenbug | judge | heisenbug | — |
| Wise ⚠ counts said heisenbug | 0 | 0 | 10 | 0.19 | npe | judge (override) | npe | — |
| Pix | 0 | 1 | 2 | 0.17 | leak | judge | leak | — |
| Faster Payments | 0 | 3 | 0 | 0.17 | race | judge | race | — |
| GNU Taler | 0 | 3 | 0 | 0.17 | heisenbug | judge | heisenbug | — |
| Stripe | 0 | 0 | 7 | 0.16 | npe | judge | npe | — |
| Affirm | 0 | 0 | 7 | 0.16 | race | judge | race | — |
| Checkout.com | 0 | 0 | 7 | 0.16 | race | judge | race | — |
| TIPS | 0 | 0 | 5 | 0.14 | heisenbug | judge | heisenbug | — |
| GoPay | 0 | 1 | 1 | 0.14 | leak | judge | leak | — |
| PayMe | 0 | 1 | 1 | 0.14 | race | judge | race | — |
| Paym | 0 | 1 | 1 | 0.14 | heisenbug | judge | heisenbug | — |
| QRIS | 0 | 2 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| SADAD | 0 | 2 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| PayCash | 0 | 2 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Orbital | 0 | 0 | 3 | 0.11 | heisenbug | judge | heisenbug | — |
| Mastercard | 0 | 0 | 3 | 0.11 | off-by-one | judge | off-by-one | — |
| ACH | 0 | 0 | 2 | 0.09 | npe | judge | npe | — |
| Pulse | 0 | 0 | 2 | 0.09 | race | judge | race | — |
| QuickPay | 0 | 1 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Paybox | 0 | 1 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| M-Pesa | 0 | 1 | 0 | 0.09 | leak | judge | leak | — |
| MEPS+ | 0 | 1 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Magnetic secure transmission | 0 | 1 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| MNET | 0 | 1 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Paytm | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| PhonePe | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Razorpay | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Fedwire | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Hawala | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Interac | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Edy | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Payment Express | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Fortis | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Braintree ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Amazon Pay ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Klarna ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Authorize.Net ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Worldpay ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Vantiv ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Worldline ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nexi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CyberSource ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Elavon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Fiserv ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| First Data ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Payeezy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TSYS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shift4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Moneris ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bambora ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nuvei ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NMI ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mollie ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GoCardless ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Paysafe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rapyd ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Paystack ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Flutterwave ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Xendit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PayU ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mercado Pago ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dLocal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EBANX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Redsys ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Trustly ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SumUp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BlueSnap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CardConnect ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dwolla ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Boku ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Airwallex ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sage Pay ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Click to Pay ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hyperwallet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MultiSafepay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Saferpay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Datatrans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HiPay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Helcim ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Getnet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Payone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Novalnet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TrueLayer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Thunes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Finix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PayNearMe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Peach Payments ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mastercard Payment Gateway Services ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paymob ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iyzico ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Toss Payments ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ECPay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DPO Group ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AsiaPay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Buckaroo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QFPay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Komoju ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kushki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Conekta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Culqi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wompi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pagar.me ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mundipagg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Openpay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Omise ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ogone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WePay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wirecard ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Credorax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Clearhaus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Netaxept ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DIBS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PayEx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Realex Payments ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DataCash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CardStream ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paystation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Flo2Cash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| eWAY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NAB Transact ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BPoint ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Qvalent ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PayWay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Merchant Warrior ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fat Zebra ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Telr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Borgun ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BluePay ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BridgePay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cardknox ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Decidir ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GlobalCollect ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iATS Payments ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iTransact ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iVeri ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IXOPAY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JetPay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LinkPoint ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Merchant e-Solutions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PayJunction ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PayTrace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paymill ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Plug'n Pay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ProPay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PSiGate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SecurionPay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Skipjack ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TransFirst ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trust Commerce ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| USA ePay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vanco ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FedACH ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NACH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AfriGO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| American Express ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| BASE24 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bKash ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BPAY ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bacs ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BTCPay Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Payconiq ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Banelco ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bankgiro ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BidPay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Billpoint ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BitPass ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bizum ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Blik ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Boleto ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| C2it ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CHAPS ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CIPS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CyberCash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cash App ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Cheque Truncation System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chip Authentication Program ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cirrus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Accel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NYCE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SHAZAM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Clover Network ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DigiCash | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Diners Club International ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| E-gold ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| E-Bullion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EFTPOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Easypaisa ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EcoCash ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Wero ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Eurocheque ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FedNow ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Faster Payment System (Hong Kong) ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Faster Payment System (Russia) ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FinTS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Flattr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Flooz.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Beenz.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fortumo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FreedomPay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GCash ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Giropay ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Girocard ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Google Checkout ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GrabPay ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IMPS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ISO 8583 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JazzCash ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jaywan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JETCO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| K-CASH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Large Value Transfer System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LankaPay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Liberty Reserve ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MobilePay ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Masterpass ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Meeza ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MintChip ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mir ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mojaloop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mondex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Moneo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MoneyGram ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Western Union ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Multibanco ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Multicaixa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NEFT ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| National Financial Switch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Neteller ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Orange Money ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Osaifu-Keitai ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| POLi Payments ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paidy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PayNow ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PayPak ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PayPay ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PayPoint ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Payoneer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PaysafeCard ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pingit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Popmoney ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Qiwi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Raast ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Remitly ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Redbanc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RuPay ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shop Pay ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Skrill ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Swish ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TARGET2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Telebirr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TWINT ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ukash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UnionPay ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Verve ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vipps ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Visa Cash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WebMoney ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| WorldRemit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| YooMoney ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zelle ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Zettle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zimswitch | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Waon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quick Wertkarte ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 1Link ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ATH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bancomat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ATM Bersama ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Banred ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MegaLink ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PRIMA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shetab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BEFTN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SPFS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STET-CORE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PE-ACH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SFMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PAPSS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bharat Connect ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BharatQR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Altyn Asyr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wave Money ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paymentwall ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Softcard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Revolution Money ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Telpay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Samsung Pay ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Paze ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Nagad ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kakao Pay ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Naver Pay ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LG Pay ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microsoft Pay ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SberPay ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 2C2P ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Peppercoin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paydiant ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mozido ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Merchant Customer Exchange ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GreenZap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Speedpass ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hundi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Universal Air Travel Plan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ASEAN Integrated QR Code Payment System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BRICS Pay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Belkart ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LankaQR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sistema de Pagamentos em Moeda Local ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Unistream ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Carta Worldwide ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BillDesk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Freecharge ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MobiKwik ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PayMate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sham Cash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Thai QR Payment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Touch 'n Go eWallet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Upay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vcash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yape ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Payanywhere ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wizzit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LevelUp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spice Money ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bangla QR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| National Unified USSD Platform ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Simpay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mi-Pay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACI Worldwide ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Barclaycard ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fiuu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ECOMMPAY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IATA Pay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PayJustNow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Webpay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Be2bill ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Creditcall ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Barclays ePDQ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Archipel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Authipay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FacilitaPay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alelo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Allied Wallet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Banwire ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cenpos ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Citrus Pay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MaxiPago ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pago Fácil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PayConex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PayGate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paymentez ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SoEasyPay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Viaklix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Axcess MS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PagSeguro ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Token.io ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cecabank ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PlacetoPay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amazon Payment Services ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Forte ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Merchantware ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pac-Net Raven ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cashnet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CashToCode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blackhawk Network ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hyperswitch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CashU ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MoneyPass ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Allpoint ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| InternetCash.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ria Money Transfer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Xoom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zong ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zolotaya Korona ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EZ-Link ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BancNet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bancontact ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ALTO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nationlink ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Banco24Horas ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EBA Clearing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mangopay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paysbuy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Remita ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SUCRE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| E-Dirham ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Billing and Settlement Plan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Clinkle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital River ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xsolla ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QR Ph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eagle Cash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lingnan Pass ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bir ecosystem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Express Payment System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LeoPay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Payonline ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dinarak ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Angadia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Unified Settlement Information Space ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Visa Buxx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Open Payment Initiative ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Maya ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SBPay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hubtel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kuapay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BharatPe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Smscoin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Wise (counts said heisenbug, now npe), Link (counts said npe, now race), SET (counts said npe, now race), MONEI (counts said npe, now heisenbug), Balanced (counts said npe, now heisenbug), Optimal Payments (counts said leak, now heisenbug), Visa (counts said leak, now off-by-one), SUM (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## payment-system
_Name a payment system_

Works on my machine:
- [ ] Adyen
- [ ] Klarna
- [ ] Paytm
- [ ] Braintree
- [ ] Razorpay
- [ ] M-Pesa
- [ ] Mondex
- [ ] Interledger
- [ ] CyberCash
- [ ] DigiCash
- [ ] Hawala
- [ ] WebMoney
- [ ] other: 

Bit Flip:
- [ ] Viaklix
- [ ] Plug'n Pay
- [ ] Netaxept
- [ ] Skipjack
- [ ] Pac-Net Raven
- [ ] CashToCode
- [ ] Zimswitch
- [ ] BASE24
- [ ] Zolotaya Korona
- [ ] Peppercoin
- [ ] Beenz.com
- [ ] Osaifu-Keitai
- [ ] Lingnan Pass
- [ ] Universal Air Travel Plan
- [ ] MintChip
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 2 |
| filter | done | 111 |
| compare | done | 0 |
| escalate | done | 73 |
| merge | done | 16 |
| aliases | done | 115 |
| recall | done | 143 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 2 |
| report | running |  |

## payment-system
_Name a payment system_

Works on my machine:
- [ ] Adyen
- [ ] Klarna
- [ ] Paytm
- [ ] Braintree
- [ ] Razorpay
- [ ] M-Pesa
- [ ] Mondex
- [ ] Interledger
- [ ] CyberCash
- [ ] DigiCash
- [ ] Hawala
- [ ] WebMoney
- [ ] other: 

Bit Flip:
- [ ] Viaklix
- [ ] Plug'n Pay
- [ ] Netaxept
- [ ] Skipjack
- [ ] Pac-Net Raven
- [ ] CashToCode
- [ ] Zimswitch
- [ ] BASE24
- [ ] Zolotaya Korona
- [ ] Peppercoin
- [ ] Beenz.com
- [ ] Osaifu-Keitai
- [ ] Lingnan Pass
- [ ] Universal Air Travel Plan
- [ ] MintChip
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 2 |
| filter | done | 111 |
| compare | done | 0 |
| escalate | done | 73 |
| merge | done | 16 |
| aliases | done | 115 |
| recall | done | 48 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 0 |
| report | running |  |

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-03 00:36 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/payment-system.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Zimswitch; DigiCash): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 526, pass B kept 526 of 2242 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted; skipped: ACH (its names match 2 different answers) |
| head recall | PASS | head 28/31 well-known probe answers playable (90%, bar 80% for claude-sonnet-5-5); all depths 63/82 (77%); 19 Inbox-only, 0 added to the Inbox; misses: JCB, Maestro, Carte Bancaire, Troy, Zengin, CNAPS, RTP, SEPA Instant, PromptPay, e-CNY, 2Checkout, Kill Bill ... (design/recall/payment-system-probe.md) |
| link coverage | WARN | 138/406 answers have an article (0 found now) (34%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 406 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 9 | 9 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 27 | 27 |
| Memory leak | 26 | 26 |
| Race condition | 32 | 32 |
| Heisenbug | 310 | 310 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 64.

Source gaps (report only, adopting a source is the owner's call): 20 listed answers the bank lacks; 16 proposed sources exist (design/source-audit/payment-system.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Zimswitch**: Zimbabwe's national interbank card and ATM switch is real and verifiable, yet almost no player would think to type it.
- **Works on my machine: DigiCash** (insider): Cypherpunk-literate players type it to show they know David Chaum's ecash, the company's famous refusal of big deals, and its 1998 bankruptcy.

Contenders:

- Bit Flip: Lingnan Pass: A regional Guangdong transit and payment card that is real and verifiable, and almost no one outside southern China would type it.
- Bit Flip: Viaklix: A defunct US payment gateway that is real but nearly forgotten, so it would almost never be typed.
- Bit Flip: Zolotaya Korona: A Russian money-transfer and payment system that is real and obscure outside Russia.
- Works on my machine: Mondex: The 1990s smartcard e-cash scheme is a known deep cut among payments veterans, but it is mid-depth, so few would type it just to look clever.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## payment-system
_Name a payment system_

Works on my machine:
- [ ] Adyen
- [ ] Klarna
- [ ] Paytm
- [ ] Braintree
- [ ] Razorpay
- [ ] M-Pesa
- [ ] Mondex
- [ ] Interledger
- [ ] CyberCash
- [ ] DigiCash
- [ ] Hawala
- [ ] WebMoney
- [ ] other: 

Bit Flip:
- [ ] Viaklix
- [ ] Plug'n Pay
- [ ] Netaxept
- [ ] Skipjack
- [ ] Pac-Net Raven
- [ ] CashToCode
- [ ] Zimswitch
- [ ] BASE24
- [ ] Zolotaya Korona
- [ ] Peppercoin
- [ ] Beenz.com
- [ ] Osaifu-Keitai
- [ ] Lingnan Pass
- [ ] Universal Air Travel Plan
- [ ] MintChip
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 2 |
| filter | done | 111 |
| compare | done | 0 |
| escalate | done | 73 |
| merge | done | 16 |
| aliases | done | 115 |
| recall | done | 10 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:20 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (78): Pac-Net Raven, Ria Money Transfer, Xoom, Magnetic secure transmission, ALTO, MNET, EBA Clearing, Clinkle, Eagle Cash, Bir ecosystem, Express Payment System, LeoPay, Payonline, Dinarak, Angadia, Visa Buxx, Open Payment Initiative, SBPay, Kuapay, Smscoin, JCB, Cartes Bancaires, Troy, Zengin, CNAPS, EBICS, STEP2, SEPA Instant, RTP, SPEI, PromptPay, CCAvenue, Kill Bill, Open Payments, Rafiki, Octopus, First Virtual, Millicent, PayWord, Chaumian ecash, NetBill, Proton, 3-D Secure, Open Banking, Maestro, e-CNY, 2Checkout, Afterpay, AirPlus International, Azonnali Fizetési Rendszer, Bancomat Pay, Bre-B, CLS, Chase Paymentech, ChronoPay, CliQ, EPC QR code, Electronic Benefit Transfer, FAST, FeliCa, LINE Pay, MB WAY, PESONet, PayShap, PaySwarm, PayPass, PicPay, PowaTag, Tenpay, V.me, Versapay, Vipps MobilePay, Visa Direct, Weve, WiPay, Yandex Pay, Ziina, nanaco.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/payment-system.md: 13.
- Left for you in the Inbox: 39 (37 unsure, 2 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:22 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): CRED (Cred is an Indian credit-card bill payment and rewards app/company, listed on Mobile payment page, but mainly a fintech app rather than a system that moves or settles money itself; weakly in scope. Tier also too common for leak given obscurity.))

- Accepted into their suggested tiers as (auto), no source names them (23): Digital River, Xsolla, Maya, NextGenPSD2, STET, CurrencyFair, eFaktura, InstaPay, JPay, Mobile Suica, Nium, Paya, Payzone, Pine Labs, RBI RTGS, Sezzle, TransferMate, Veem, BroBizz, Fonix, GoPago, GovPay, Red Dot Payment.
- Folded into an existing answer as an alias (3): PayPal Here -> PayPal, SEPA Instant Credit Transfer -> SEPA Instant, Stripe Connect -> Stripe.
- Rejected to design/inbox-rejected/payment-system.md: 2.
- Left for you in the Inbox: 22 (20 unsure, 2 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:29 UTC (Sonnet; precision check 1/2; flagged (stayed in the Inbox): ACI Worldwide (ACI Worldwide is a company (payment software vendor) listed in Wikipedia's Payment systems category and as a Hyperswitch connector. Scope excludes individual companies as such; its products (BASE24, ACI Payments Hub) would be the systems. Tier 'Race condition' is plausible only if it were a member.))

- Accepted into their suggested tiers as (auto), no source names them (1): Facebook Payments.
- Folded into an existing answer as an alias (1): Faster Payment System -> Faster Payments.
- Rejected to design/inbox-rejected/payment-system.md: 5.
- Left for you in the Inbox: 19 (17 unsure, 2 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:20 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (61): ACI Worldwide, Alelo, Blackhawk Network, eServGlobal, PayPal Beacon, Bundle Africa, MMQR, AllPay, Access, Afriex, Antom, AstroPay, Atlantic Money, AzeriCard, Azimo, BC Card, Bank Clearing Center, Bank of America Merchant Services, Bankcard, Carte Bancaire (CB), Carte Bleue, Cayan, Dankort, Digital euro, Digital pound, Digital ruble, Digital rupee, e-Cedi, Electronic Payment Services, Elo, Eurocard, Geldkarte, Internet Open Trading Protocol, jPOS, LBCoin, Laser, mBridge, MyanmarPay, Nimoca, OPay, Ozow, PalmPay, PayDirect, Pepper, PiTaPa, PlaySpan, Qi Card, RecargaPay, Scalapay, Solo, StormPay, Suica, TOICA, Tarjeta Transporte Público, Tarjeta bip!, T-money, TrialPay, V PAY, Ventra, Visa Electron, YooKassa.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/payment-system.md: 2.
- Left for you in the Inbox: 78 (75 unsure, 3 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:45 UTC (Sonnet; its 51 unsure to Opus, which answered 51; precision check 7/10, second sample 10/10; flagged (stayed in the Inbox): Bill.com (Accounts payable/invoicing software; scope excludes billing and invoicing software, though listed in Category:Payment systems.); Naranja X (Argentine fintech company/card issuer, a company rather than a payment system; also tier too shallow for such an obscure entity.); ECache (Digital gold currency provider; a currency-like/crypto-adjacent e-currency service, though listed in the Payment systems category. Out as currency, not clearly a payment system; leaning reject.))

- Accepted into their suggested tiers as (auto), no source names them (68): Barclaycard, Archipel, Fortis, Cashnet, CRED, Gyft, Apple Card, Barik card, BusPlus, CIPURSE, China T-Union, Clipper, DESUCA, E-Toll, E-ZPass, EZ TAG, EasyCard, Escrow.com, FASTag, FasTrak, Gravity Payments, HGS, Hi-pass, Hypur, I-PASS, IC e-card, International Payments Framework, Istanbulkart, Jak Lingko, Kitaca, Leaf, LuLuCa, MOBIB, Macau Pass, Mejiron Nimoca, Moniepoint Inc., MyRapid Card, National Parking Platform, Nationwide Mutual Usage Service, Noda, North, OV-chipkaart, Oink, Oyster, ParkMobile, Pingping, Powa Technologies, Presto, Qchex, RGK Mobile, Rabbit Card, Rain, Rapid Pass, SUBE, Shanghai Public Transport Card, Shenzhen Tong, SmarTrip, SmartRider, SunPass, Telepass, Tipalti, TrueMoney, TxTag, Ualá, VisionPLUS, Viva Wallet, VugaPay, Zentoshin.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/payment-system.md: 4.
- Left for you in the Inbox: 6 (3 unsure, 0 proposed aliases, 3 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:19 UTC (Sonnet; its 102 unsure to Opus, which answered 98; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (144): Agent Payments Protocol, Agentic Commerce Protocol, BAHTNET, BI-FAST, BI-RTGS, BOJ-NET, BOK-Wire+, Bakong, BankAxept, CAFE, Chipknip, CyberCoin, Cyclos, DuitNow, EMVCo QR, Express Elixir, ICOCA, JAM-DEX, L402, Lynx, Mastercard Agent Pay, MicroMint, NetCash, NetCheque, PASMO, Payum, Project Nexus, RITS, RIX, SAMOS, SORBNET2, Swiss Interbank Clearing, Visa Intelligent Commerce, Web Monetization, iKP, Steam Wallet, AT HOP, Akbil, Andante, Arc, BakıKART, Bankers' Clearing House, Bee Card, Beep, Bilhete Único, Breeze Card, CHATS, Calypso, Cartio Micropayments, CharlieCard, Chicago Card, Common Markup for Micropayment Per-Fee-Links, Compass Card, Copper Card, DCash, Drex, Ecomyca, Enition, Farepay, Flowbird, Freedom Card, GC-Tech, Go To card, Go card, HOLO card, Hanaro Card, Hareca, Hayakaken, Hop Fastpass, ICa, IESERV, ITSO, Iff card, IruCa, Jalda, KGS, LisboaViva, Lítačka, METRO Q Card, MRT Pass, Manaca, Mangmoom card, MetCard, Metrebus, MetroCard, Micropayment Transfer Protocol (MPTP), More Card, Motu Move, Multivía, MyWay, Mybi, Myki, NTSys, Nagasaki Smart Card, National Common Mobility Card (NCMC), Navigo, NewGenPay MicroPayments, Nice Pass, Nol, OKICA, OMNY, ORCA card, OVpay, Opal, Opus card, PASPY, Passca, Passnet, Pay2See, Pronto, RapiCa, Rav Kav, Reisekort, Rejsekort, RioCard, Ryuto, SAPICA, SEMPER, SEPTA Key, SUGOCA, Silesian Public Services Card, SmartLink, Snapper, Suzhoutong, Swift card, T kort, T-mobilitat, TAP card, TFI Leap Card, TaiwanMoney Card, Tarjeta de Movilidad Integrada, The Key, Tranpass, Trivnet, Troika, Técély card, Urbana, Vem, Yang Cheng Tong, Yikatong, Yorcard, e-Naira, İzmir Kentkart, İzmirim Kart.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/payment-system.md: 26.
- Left for you in the Inbox: 12 (8 unsure, 0 proposed aliases, 4 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:13 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): SIC -> Swiss Interbank Clearing.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/payment-system.md: 3.
- Left for you in the Inbox: 8 (4 unsure, 0 proposed aliases, 4 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
