# Scoring: payment-system (Name a payment system)

404 answers (Bit Flip and Works on my machine left out); 13 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 9 (2%) | 9 | 0 |
| npe | 28 (7%) | 28 | 0 |
| leak | 24 (6%) | 24 | 0 |
| race | 30 (7%) | 30 | 0 |
| heisenbug | 313 (77%) | 313 | 0 |

Same tier as today: 404/404 (100%).

## Off-by-one (9)

Mastercard 7.0* [18203c 175q 0f 0s], American Express 6.0* [31660c 0q 0f 0s], PayPal 5.7 [59561c 21086q 0f 0s], Visa 5.3 [1218c 0q 0f 0s], Apple Pay 5.0 [8130c 762q 0f 0s], Cash App 5.0* [66235c 0q 0f 0s], Western Union 5.0* [10571c 0q 0f 0s], Amazon Pay 5.0* [1382c 115q 0f 0s], Stripe 4.8 [0c 12150q 0f 0s]

## Null pointer exception (28)

Square 4.3 [5254c 0q 0f 0s], Google Pay 4.3 [3070c 606q 0f 0s], Venmo 4.2 [12335c 65q 0f 0s], Alipay 3.2 [6040c 39q 0f 0s], Klarna 2.9 [20670c 49q 0f 0s], Samsung Pay 2.9 [1095c 8q 0f 0s], WeChat Pay 2.8 [1583c 0q 0f 0s], Discover 2.8 [0c 0q 0f 0s], EMV 2.8 [5038c 0q 0f 0s], Wise 2.8 [19257c 6q 0f 0s], Zelle 2.7 [26045c 3q 0f 0s], ACH 2.7 [2922c 0q 0f 0s], UPI 2.7 [16547c 0q 0f 0s], SWIFT 2.6 [11362c 0q 0f 0s], Paytm 2.5 [7810c 341q 0f 0s], Authorize.Net 2.5 [330c 1257q 0f 0s], Braintree 2.4 [6220c 1532q 0f 0s], Affirm 2.4 [0c 0q 0f 0s], PhonePe 2.3 [15630c 28q 0f 0s], PayPay 2.2 [1711c 0q 0f 0s], MoneyGram 2.1 [2355c 0q 0f 0s], Checkout.com 2.1 [2166c 0q 0f 0s], Shop Pay 2.1 [2546c 0q 0f 0s], EFTPOS 2.1 [2242c 0q 0f 0s], Adyen 2.1 [4759c 162q 0f 0s], Payoneer 2.0 [3112c 0q 0f 0s], Skrill 2.0 [1534c 17q 0f 0s], Wero 0.8 [6942c 0q 0f 0s]

## Memory leak (24)

SEPA 2.0 [14124c 9q 0f 0s], Razorpay 2.0 [0c 523q 0f 0s], M-Pesa 2.0 [4730c 35q 0f 0s], Worldpay 2.0 [0c 131q 0f 0s], UnionPay 2.0 [5204c 0q 0f 0s], Diners Club International 1.9 [7440c 0q 0f 0s], GCash 1.9 [5702c 0q 0f 0s], CyberSource 1.8 [406c 122q 0f 0s], Mercado Pago 1.8 [0c 44q 0f 0s], Flutterwave 1.8 [1658c 63q 0f 0s], Google Checkout 1.6 [172c 366q 0f 0s], BTCPay Server 1.6 [133c 10q 2f 7946s], Dwolla 1.6 [0c 84q 0f 0s], Sage Pay 1.6 [0c 560q 0f 0s], Pix 1.5 [7418c 0q 0f 0s], PayU 1.5 [1287c 189q 0f 0s], GoCardless 1.5 [0c 47q 0f 0s], Vipps 1.4 [3731c 0q 0f 0s], Flattr 1.3 [0c 45q 0f 0s], ISO 8583 1.2 [11093c 284q 1f 0s], hawala 1.1 [9923c 0q 0f 0s], BlueSnap 1.1 [0c 98q 0f 0s], First Data 1.1 [1876c 53q 0f 0s], Paymill 1.0 [0c 53q 0f 0s]

## Race condition (30)

MobilePay 1.9 [2293c 0q 0f 0s], Paystack 1.8 [0c 27q 0f 0s], Interac 1.8 [2786c 0q 0f 0s], Payone 1.8 [0c 13q 0f 0s], PaysafeCard 1.7 [1874c 0q 0f 0s], Blik 1.6 [2190c 0q 0f 0s], ISO 20022 1.6 [1969c 0q 0f 0s], bKash 1.5 [2828c 0q 0f 0s], Paysafe 1.5 [1669c 17q 0f 0s], eWAY 1.5 [1049c 17q 0f 0s], Airwallex 1.4 [3554c 0q 0f 0s], Swish 1.4 [1668c 0q 2f 0s], RuPay 1.4 [3264c 0q 0f 0s], Easypaisa 1.3 [1911c 4q 0f 0s], PSD2 1.3 [979c 19q 0f 0s], WePay 1.3 [954c 20q 0f 0s], Mangopay 1.3 [0c 20q 0f 0s], Bizum 1.3 [1162c 0q 0f 0s], MobiKwik 1.3 [2625c 0q 0f 0s], Mir 1.2 [1648c 0q 0f 0s], BharatPe 1.2 [4852c 0q 0f 0s], Cirrus 1.2 [1519c 0q 1f 0s], JazzCash 1.1 [4915c 0q 0f 0s], Bambora 0.9 [0c 15q 0f 0s], BRICS Pay 0.8 [1871c 0q 0f 0s], Fortumo 0.8 [185c 13q 0f 0s], Payeezy 0.6 [0c 16q 0f 0s], Paze 0.5 [3120c 0q 0f 0s], USA ePay 0.4 [0c 11q 0f 0s], Citrus Pay 0.4 [0c 25q 0f 0s]

## Heisenbug (313)

iDEAL 1.9 [1028c 0q 0f 0s], PayNow 1.9 [760c 0q 0f 0s], SumUp 1.9 [0c 0q 0f 0s], Zettle 1.8 [1209c 0q 0f 0s], GrabPay 1.7 [71c 0q 0f 0s], Wirecard 1.6 [0c 4q 0f 0s], Trustly 1.6 [1203c 0q 0f 0s], Touch 'n Go eWallet 1.6 [965c 0q 0f 0s], Kakao Pay 1.6 [0c 0q 0f 0s], WorldRemit 1.5 [0c 0q 0f 0s], BPAY 1.5 [831c 0q 0f 0s], Girocard 1.4 [859c 0q 0f 0s], Rapyd 1.4 [695c 0q 0f 0s], FedNow 1.4 [803c 0q 0f 0s], Click to Pay 1.4 [0c 0q 0f 0s], Boleto 1.4 [321c 0q 0f 0s], NACH 1.4 [295c 0q 0f 0s], Freecharge 1.4 [0c 0q 0f 0s], CardConnect 1.4 [0c 0q 0f 0s], Remitly 1.4 [0c 0q 0f 0s], NEFT 1.4 [1184c 0q 0f 0s], EZ-Link 1.4 [792c 0q 0f 0s], PagSeguro 1.4 [0c 0q 0f 0s], Bancontact 1.4 [0c 0q 0f 0s], Giropay 1.3 [312c 0q 0f 0s], Fedwire 1.3 [912c 0q 0f 0s], TWINT 1.3 [716c 0q 1f 0s], Bancomat 1.3 [703c 0q 0f 0s], Mastercard Payment Gateway Services 1.3 [0c 0q 0f 0s], QR Ph 1.3 [0c 0q 0f 0s], Mollie 1.3 [0c 0q 0f 0s], IMPS 1.3 [967c 0q 0f 0s], Bacs 1.3 [909c 0q 0f 0s], Allpoint 1.3 [267c 0q 0f 0s], CHIPS 1.3 [0c 0q 0f 0s], WebMoney 1.3 [529c 0q 0f 0s], Masterpass 1.3 [429c 0q 0f 0s], Faster Payments 1.3 [752c 0q 0f 0s], Elavon 1.3 [823c 0q 0f 0s], Orange Money 1.3 [425c 0q 0f 0s], Xendit 1.3 [0c 0q 0f 0s], Redsys 1.3 [0c 0q 0f 0s], Naver Pay 1.3 [0c 0q 0f 0s], Clover Network 1.2 [1247c 0q 1f 0s], CHAPS 1.2 [867c 0q 0f 0s], Neteller 1.2 [0c 4q 0f 0s], Fiserv 1.2 [0c 0q 0f 0s], Pingit 1.2 [89c 0q 0f 0s], Upay 1.2 [0c 0q 0f 0s], Link 1.2 [0c 0q 0f 0s], Hyperwallet 1.2 [0c 0q 0f 0s], Getnet 1.2 [0c 0q 0f 0s], Payconiq 1.2 [405c 0q 0f 0s], Paidy 1.2 [281c 0q 0f 0s], SberPay 1.2 [0c 0q 0f 0s], BillDesk 1.2 [0c 0q 0f 0s], PayMe 1.2 [446c 0q 2f 92s], GoPay 1.2 [49c 0q 0f 0s], Nagad 1.2 [1071c 0q 0f 0s], Bankgiro 1.2 [39c 0q 0f 0s] ...

## Recency: lifted one tier by a rise in the last two years

- Wero: Memory leak -> Null pointer exception — hn "wero + wallet": 4 in the two years to 2024-12, 75 since (62 of them in the last 12 months), by 4 people before and 57 since in 38 threads; wiki Wero: 3,222 readers a month in 2024-11, 6,942 now
- Vipps: Race condition -> Memory leak — hn "vipps": 24 in the two years to 2024-12, 58 since (43 of them in the last 12 months), by 20 people before and 38 since in 29 threads; wiki Vipps: 1,006 readers a month in 2024-11, 3,731 now
- Bizum: Heisenbug -> Race condition — hn "bizum": 7 in the two years to 2024-12, 67 since (55 of them in the last 12 months), by 7 people before and 52 since in 21 threads; wiki Bizum: no recorded readers in 2024-11 under this or a former title, 1,162 a month now

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
