# Scoring: nodejs-core-module (Name a Node.js core module)

61 answers (Bit Flip and Works on my machine left out); 7 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 6 (10%) | 6 | 0 |
| npe | 19 (31%) | 18 | 0 |
| leak | 10 (16%) | 9 | 0 |
| race | 1 (2%) | 4 | 0 |
| heisenbug | 25 (41%) | 24 | 0 |

Same tier as today: 57/61 (93%).

## Off-by-one (6)

fs 5.5 [0c 19255q 0f 0s 0p], http 5.4 [49530c 71956q 0f 0s 0p], process 5.0* [0c 0q 1f 131s 0p], https 5.0* [0c 28890q 0f 0s 0p], console 5.0* [0c 0q 0f 0s 0p], events 4.6 [0c 38228q 1f 1409s 0p]

## Null pointer exception (19)

path 4.3 [0c 0q 1f 0s 0p], url 4.0* [0c 0q 1f 376s 0p], assert 4.0* [0c 6q 1f 299s 0p], stream 3.8 [0c 15753q 5f 0s 0p], crypto 3.6 [0c 15116q 2f 0s 0p], buffer 3.2 [0c 7091q 15f 1897s 0p], child_process 3.1 [0c 2250q 0f 0s 0p], net 3.0 [0c 0q 0f 0s 0p], dns 3.0 [0c 0q 0f 0s 0p], util 2.9 [0c 0q 3f 257s 0p], os 2.9 [0c 0q 0f 0s 0p], cluster 2.5 [0c 175q 0f 0s 0p], querystring 2.4 [0c 5200q 1f 285s 0p], timers 2.4 [0c 19660q 1f 0s 0p], _stream_transform 2.3 [0c 0q 0f 0s 0p], readline 2.3 [0c 2649q 59f 0s 0p], zlib 2.2 [0c 2394q 56f 64s 0p], tls 2.1 [0c 0q 0f 0s 0p], http2 2.0 [0c 2022q 0f 0s 0p]

## Memory leak (10)

repl 1.9 [0c 1507q 1f 0s 0p], worker_threads 1.8 [0c 121q 0f 0s 0p], inspector 1.5 [0c 278q 3f 0s 0p], constants 1.4 [0c 10343q 0f 0s 0p], sqlite 1.4 [0c 95145q 63f 0s 0p], async_hooks 1.0 [0c 36q 0f 0s 0p], quic 0.7 [0c 161q 0f 0s 0p], wasi 0.5 [0c 50q 0f 0s 0p], _http_client 0.0* [0c 6880q 2f 0s 0p], _http_server 0.0* [0c 1328q 2f 0s 0p]

## Race condition (1)

vm 1.1 [0c 12q 0f 0s 0p]

## Heisenbug (25)

module 1.7 [0c 0q 0f 0s 0p], _stream_passthrough 1.6 [0c 0q 0f 0s 0p], dgram 1.6 [0c 0q 0f 0s 0p], sys 1.4 [0c 0q 0f 0s 0p], tty 1.4 [0c 0q 0f 0s 0p], v8 1.3 [0c 0q 0f 0s 0p], _stream_duplex 1.3 [0c 0q 0f 0s 0p], _stream_readable 1.3 [0c 0q 0f 0s 0p], perf_hooks 1.2 [0c 0q 0f 0s 0p], _http_agent 1.1 [0c 0q 0f 0s 0p], domain 0.9 [0c 0q 0f 0s 0p], string_decoder 0.9 [0c 0q 3f 39s 0p], _http_incoming 0.8 [0c 0q 0f 0s 0p], diagnostics_channel 0.8 [0c 0q 0f 0s 0p], trace_events 0.7 [0c 0q 0f 0s 0p], _http_outgoing 0.7 [0c 0q 0f 0s 0p], _stream_writable 0.6 [0c 0q 0f 0s 0p], _linklist 0.5 [0c 0q 0f 0s 0p], sea 0.4 [0c 0q 0f 0s 0p], _tls_wrap 0.3 [0c 0q 3f 0s 0p], _http_common 0.3 [0c 0q 0f 0s 0p], _tls_common 0.3 [0c 0q 0f 0s 0p], _stream_wrap 0.3 [0c 0q 0f 0s 0p], smalloc 0.3 [0c 0q 0f 0s 0p], freelist 0.2 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
