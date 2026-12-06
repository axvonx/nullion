# Scoring: payment-system (Name a payment system)

404 answers (Bit Flip and Works on my machine left out); 13 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 9 (2%) | 9 | 0 |
| npe | 28 (7%) | 28 | 0 |
| leak | 26 (6%) | 24 | 0 |
| race | 36 (9%) | 30 | 0 |
| heisenbug | 305 (75%) | 313 | 0 |

Same tier as today: 395/404 (98%).

## Off-by-one (9)

Mastercard 7.0* [18203c 175q 0f 0s 1407p], American Express 6.0* [31660c 0q 0f 0s 415p], PayPal 5.7 [59561c 21086q 0f 0s 2069p], Visa 5.3 [1218c 0q 0f 0s 4p], Apple Pay 5.0 [8130c 762q 0f 0s 0p], Cash App 5.0* [66235c 0q 0f 0s 0p], Western Union 5.0* [10571c 0q 0f 0s 0p], Amazon Pay 5.0* [1382c 115q 0f 0s 31p], Stripe 4.8 [0c 12150q 0f 0s 0p]

## Null pointer exception (28)

Square 4.3 [5254c 0q 0f 0s 0p], Google Pay 4.3 [3070c 606q 0f 0s 430p], Venmo 4.2 [12335c 65q 0f 0s 396p], Alipay 3.2 [6040c 39q 0f 0s 141p], Klarna 2.9 [20670c 49q 0f 0s 387p], Samsung Pay 2.9 [1095c 8q 0f 0s 22p], WeChat Pay 2.8 [1583c 0q 0f 0s 24p], Discover 2.8 [0c 0q 0f 0s 0p], EMV 2.8 [5038c 0q 0f 0s 4p], Wise 2.8 [19257c 6q 0f 0s 40p], Zelle 2.7 [26045c 3q 0f 0s 256p], ACH 2.7 [2922c 0q 0f 0s 6p], UPI 2.7 [16547c 0q 0f 0s 10p], SWIFT 2.6 [11362c 0q 0f 0s 0p], Paytm 2.5 [7810c 341q 0f 0s 13p], Authorize.Net 2.5 [330c 1257q 0f 0s 0p], Braintree 2.4 [6220c 1532q 0f 0s 0p], Affirm 2.4 [0c 0q 0f 0s 0p], PhonePe 2.3 [15630c 28q 0f 0s 10p], PayPay 2.2 [1711c 0q 0f 0s 35p], MoneyGram 2.1 [2355c 0q 0f 0s 12p], Checkout.com 2.1 [2166c 0q 0f 0s 21p], Shop Pay 2.1 [2546c 0q 0f 0s 0p], EFTPOS 2.1 [2242c 0q 0f 0s 19p], Adyen 2.1 [4759c 162q 0f 0s 139p], Payoneer 2.0 [3112c 0q 0f 0s 18p], Skrill 2.0 [1534c 17q 0f 0s 1p], Wero 0.8 [6942c 0q 0f 0s 6p]

## Memory leak (26)

SEPA 2.0 [14124c 9q 0f 0s 318p], Razorpay 2.0 [0c 523q 0f 0s 33p], M-Pesa 2.0 [4730c 35q 0f 0s 0p], Worldpay 2.0 [0c 131q 0f 0s 14p], UnionPay 2.0 [5204c 0q 0f 0s 34p], Diners Club International 1.9 [7440c 0q 0f 0s 11p], GCash 1.9 [5702c 0q 0f 0s 6p], CyberSource 1.8 [406c 122q 0f 0s 3p], Mercado Pago 1.8 [0c 44q 0f 0s 12p], Flutterwave 1.8 [1658c 63q 0f 0s 3p], Google Checkout 1.6 [172c 366q 0f 0s 3p], BTCPay Server 1.6 [133c 10q 2f 7946s 7p], Dwolla 1.6 [0c 84q 0f 0s 7p], Sage Pay 1.6 [0c 560q 0f 0s 1p], Pix 1.5 [7418c 0q 0f 0s 0p], PayU 1.5 [1287c 189q 0f 0s 3p], GoCardless 1.5 [0c 47q 0f 0s 19p], FedNow 1.4 [803c 0q 0f 0s 118p], Vipps 1.4 [3731c 0q 0f 0s 38p], Flattr 1.3 [0c 45q 0f 0s 30p], Bizum 1.3 [1162c 0q 0f 0s 52p], ISO 8583 1.2 [11093c 284q 1f 0s 14p], hawala 1.1 [9923c 0q 0f 0s 35p], BlueSnap 1.1 [0c 98q 0f 0s 0p], First Data 1.1 [1876c 53q 0f 0s 0p], Paymill 1.0 [0c 53q 0f 0s 0p]

## Race condition (36)

MobilePay 1.9 [2293c 0q 0f 0s 37p], SumUp 1.9 [0c 0q 0f 0s 21p], Paystack 1.8 [0c 27q 0f 0s 13p], Interac 1.8 [2786c 0q 0f 0s 77p], Payone 1.8 [0c 13q 0f 0s 0p], PaysafeCard 1.7 [1874c 0q 0f 0s 7p], Wirecard 1.6 [0c 4q 0f 0s 83p], Blik 1.6 [2190c 0q 0f 0s 0p], ISO 20022 1.6 [1969c 0q 0f 0s 26p], bKash 1.5 [2828c 0q 0f 0s 0p], Paysafe 1.5 [1669c 17q 0f 0s 7p], eWAY 1.5 [1049c 17q 0f 0s 0p], Airwallex 1.4 [3554c 0q 0f 0s 17p], Swish 1.4 [1668c 0q 2f 0s 0p], Girocard 1.4 [859c 0q 0f 0s 37p], RuPay 1.4 [3264c 0q 0f 0s 29p], Easypaisa 1.3 [1911c 4q 0f 0s 0p], PSD2 1.3 [979c 19q 0f 0s 96p], WePay 1.3 [954c 20q 0f 0s 6p], Fedwire 1.3 [912c 0q 0f 0s 18p], TWINT 1.3 [716c 0q 1f 0s 30p], Mangopay 1.3 [0c 20q 0f 0s 1p], MobiKwik 1.3 [2625c 0q 0f 0s 0p], Fiserv 1.2 [0c 0q 0f 0s 22p], Mir 1.2 [1648c 0q 0f 0s 0p], BharatPe 1.2 [4852c 0q 0f 0s 0p], Cirrus 1.2 [1519c 0q 1f 0s 0p], JazzCash 1.1 [4915c 0q 0f 0s 0p], Bambora 0.9 [0c 15q 0f 0s 0p], BRICS Pay 0.8 [1871c 0q 0f 0s 4p], Fortumo 0.8 [185c 13q 0f 0s 0p], GNU Taler 0.6 [1111c 0q 0f 0s 63p], Payeezy 0.6 [0c 16q 0f 0s 0p], Paze 0.5 [3120c 0q 0f 0s 0p], USA ePay 0.4 [0c 11q 0f 0s 0p], Citrus Pay 0.4 [0c 25q 0f 0s 0p]

## Heisenbug (305)

iDEAL 1.9 [1028c 0q 0f 0s 0p], PayNow 1.9 [760c 0q 0f 0s 0p], Zettle 1.8 [1209c 0q 0f 0s 4p], GrabPay 1.7 [71c 0q 0f 0s 2p], Trustly 1.6 [1203c 0q 0f 0s 3p], Touch 'n Go eWallet 1.6 [965c 0q 0f 0s 1p], Kakao Pay 1.6 [0c 0q 0f 0s 2p], WorldRemit 1.5 [0c 0q 0f 0s 0p], BPAY 1.5 [831c 0q 0f 0s 2p], Rapyd 1.4 [695c 0q 0f 0s 0p], Click to Pay 1.4 [0c 0q 0f 0s 0p], Boleto 1.4 [321c 0q 0f 0s 1p], NACH 1.4 [295c 0q 0f 0s 1p], Freecharge 1.4 [0c 0q 0f 0s 0p], CardConnect 1.4 [0c 0q 0f 0s 0p], Remitly 1.4 [0c 0q 0f 0s 6p], NEFT 1.4 [1184c 0q 0f 0s 7p], EZ-Link 1.4 [792c 0q 0f 0s 0p], PagSeguro 1.4 [0c 0q 0f 0s 1p], Bancontact 1.4 [0c 0q 0f 0s 14p], Giropay 1.3 [312c 0q 0f 0s 14p], Bancomat 1.3 [703c 0q 0f 0s 14p], Mastercard Payment Gateway Services 1.3 [0c 0q 0f 0s 8p], QR Ph 1.3 [0c 0q 0f 0s 0p], Mollie 1.3 [0c 0q 0f 0s 0p], IMPS 1.3 [967c 0q 0f 0s 0p], Bacs 1.3 [909c 0q 0f 0s 0p], Allpoint 1.3 [267c 0q 0f 0s 0p], CHIPS 1.3 [0c 0q 0f 0s 1p], WebMoney 1.3 [529c 0q 0f 0s 3p], Masterpass 1.3 [429c 0q 0f 0s 3p], Faster Payments 1.3 [752c 0q 0f 0s 0p], Elavon 1.3 [823c 0q 0f 0s 0p], Orange Money 1.3 [425c 0q 0f 0s 0p], Xendit 1.3 [0c 0q 0f 0s 0p], Redsys 1.3 [0c 0q 0f 0s 2p], Naver Pay 1.3 [0c 0q 0f 0s 0p], Clover Network 1.2 [1247c 0q 1f 0s 0p], CHAPS 1.2 [867c 0q 0f 0s 0p], Neteller 1.2 [0c 4q 0f 0s 0p], Pingit 1.2 [89c 0q 0f 0s 1p], Upay 1.2 [0c 0q 0f 0s 0p], Link 1.2 [0c 0q 0f 0s 0p], Hyperwallet 1.2 [0c 0q 0f 0s 1p], Getnet 1.2 [0c 0q 0f 0s 0p], Payconiq 1.2 [405c 0q 0f 0s 16p], Paidy 1.2 [281c 0q 0f 0s 0p], SberPay 1.2 [0c 0q 0f 0s 0p], BillDesk 1.2 [0c 0q 0f 0s 4p], PayMe 1.2 [446c 0q 2f 92s 0p], GoPay 1.2 [49c 0q 0f 0s 0p], Nagad 1.2 [1071c 0q 0f 0s 0p], Bankgiro 1.2 [39c 0q 0f 0s 1p], PayNearMe 1.2 [0c 0q 0f 0s 0p], iyzico 1.2 [0c 0q 0f 0s 0p], QRIS 1.2 [1306c 0q 0f 0s 8p], Jaywan 1.2 [275c 0q 0f 0s 1p], Pagar.me 1.2 [0c 0q 0f 0s 0p], Multicaixa 1.1 [69c 0q 0f 0s 0p], YooMoney 1.1 [613c 0q 0f 0s 0p] ...

## Recency: lifted one tier by a rise in the last two years

- Wero: Memory leak -> Null pointer exception — hn "wero + wallet": 4 in the two years to 2024-12, 75 since (62 of them in the last 12 months), by 4 people before and 57 since in 38 threads; wiki Wero: 3,222 readers a month in 2024-11, 6,942 now
- Vipps: Race condition -> Memory leak — hn "vipps": 24 in the two years to 2024-12, 58 since (43 of them in the last 12 months), by 20 people before and 38 since in 29 threads; wiki Vipps: 1,006 readers a month in 2024-11, 3,731 now
- Bizum: Race condition -> Memory leak — hn "bizum": 7 in the two years to 2024-12, 67 since (55 of them in the last 12 months), by 7 people before and 52 since in 21 threads; wiki Bizum: no recorded readers in 2024-11 under this or a former title, 1,162 a month now

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
