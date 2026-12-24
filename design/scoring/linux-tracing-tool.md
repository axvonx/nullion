# Scoring: linux-tracing-tool (Name a Linux tracing tool)

290 answers (Bit Flip and Works on my machine left out); 12 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 25 (9%) | 23 | 0 |
| leak | 5 (2%) | 11 | 0 |
| race | 16 (6%) | 40 | 0 |
| heisenbug | 242 (83%) | 214 | 6 |

Same tier as today: 255/290 (88%).

## Off-by-one (2)

strace 4.3 [509c 836q 43f 2729s 191p], tcpdump 3.6 [0c 2014q 47f 0s 122p]

## Null pointer exception (25)

perf 3.5 [707c 1202q 0f 0s 4p], Valgrind 3.4 [1648c 4188q 45f 0s 270p], eBPF 2.9 [5296c 761q 0f 0s 722p], perf trace 2.8 [0c 0q 0f 0s 2p], perf-tools 2.8 [0c 0q 5f 10491s 5p], ptrace 2.7 [0c 488q 0f 0s 0p], ftrace 2.7 [184c 148q 0f 0s 23p], sysdig 2.7 [0c 26q 14f 8325s 31p], sotruss 2.7 [0c 0q 0f 0s 0p], ltrace 2.6 [115c 67q 30f 0s 3p], SystemTap 2.6 [189c 147q 23f 0s 7p], bpftrace 2.6 [0c 18q 15f 10445s 38p], BCC 2.5 [0c 0q 0f 0s 0p], auditd 2.4 [0c 313q 0f 0s 27p], kprobes 2.4 [0c 89q 0f 0s 11p], iolatency 2.3 [0c 0q 0f 0s 0p], LTTng 2.2 [99c 93q 0f 0s 4p], Perfetto 2.1 [0c 20q 9f 6857s 37p], gprof 2.1 [0c 324q 0f 0s 8p], trace-cmd 2.1 [0c 0q 17f 0s 1p], DTrace 2.0 [883c 307q 3f 196s 166p], eprobes 2.0 [0c 0q 0f 0s 1p], execsnoop 2.0 [0c 0q 0f 0s 2p], trace 2.0* [0c 0q 1f 0s 0p], trace events 2.0* [0c 0q 0f 0s 0p]

## Memory leak (5)

Systrace 1.8 [0c 154q 0f 0s 0p], OProfile 1.7 [59c 78q 18f 0s 0p], LLVM XRay 1.0 [0c 109q 0f 0s 1p], magic-trace 0.7 [0c 0q 1f 6508s 0p], ViTE 0.4 [0c 6184q 0f 0s 0p]

## Race condition (16)

uprobes 2.0 [0c 10q 0f 0s 17p], ply 2.0 [0c 0q 0f 1033s 0p], heaptrack 1.7 [0c 0q 17f 4207s 7p], blktrace 1.5 [0c 17q 17f 0s 2p], NVIDIA Nsight Systems 1.5 [0c 15q 3f 0s 9p], LTTng-UST 1.4 [0c 0q 29f 156s 0p], mtrace 1.4 [0c 26q 1f 0s 0p], apitrace 1.4 [0c 0q 19f 2887s 1p], uftrace 1.3 [0c 0q 12f 3499s 2p], Babeltrace 1.2 [0c 22q 25f 126s 0p], Tracee 1.1 [0c 0q 2f 4690s 0p], Palanteer 0.9 [0c 0q 1f 2214s 0p], pwru 0.9 [0c 0q 5f 3857s 3p], Inspektor Gadget 0.8 [0c 0q 2f 2998s 1p], lurk 0.5 [0c 0q 3f 1160s 0p], Bytehound 0.4 [0c 0q 1f 4818s 0p]

## Heisenbug (242)

funccount 2.0 [0c 0q 0f 0s 0p], tcptop 2.0 [0c 0q 0f 0s 1p], rr 1.9 [0c 0q 0f 0s 8p], profile 1.9 [0c 0q 0f 0s 0p], LatencyTOP 1.9 [0c 0q 14f 0s 0p], opensnoop 1.9 [0c 0q 0f 0s 2p], blk 1.8 [0c 0q 0f 0s 0p], trace_printk 1.8 [0c 0q 0f 0s 0p], llcstat 1.7 [0c 0q 0f 0s 0p], kretprobes 1.7 [0c 0q 0f 0s 0p], runqlat 1.7 [0c 0q 0f 0s 0p], Kernel markers 1.6 [0c 0q 0f 0s 0p], runqslower 1.6 [0c 0q 0f 0s 0p], Retis 1.6 [0c 0q 1f 559s 0p], KernelShark 1.6 [0c 0q 10f 0s 0p], statsnoop 1.6 [0c 0q 0f 0s 0p], function_graph 1.5 [0c 0q 0f 0s 0p], cachestat 1.5 [0c 0q 0f 0s 0p], latrace 1.5 [0c 0q 6f 0s 0p], dcsnoop 1.5 [0c 0q 0f 0s 0p], tracepoints 1.5 [0c 0q 0f 0s 2p], LTTng Analyses 1.5 [0c 0q 1f 0s 0p], tcptracer 1.5 [0c 0q 0f 0s 0p], biotop 1.4 [0c 0q 0f 0s 0p], Linux Trace Toolkit 1.4 [16c 0q 0f 0s 0p], Trace Compass 1.4 [0c 4q 2f 0s 0p], nodestat 1.4 [0c 0q 0f 0s 0p], LTTV 1.4 [0c 0q 3f 0s 0p], tcpconnect 1.4 [0c 0q 0f 0s 1p], functrace 1.4 [0c 0q 0f 0s 0p], cpudist 1.4 [0c 0q 0f 0s 0p], exitsnoop 1.4 [0c 0q 0f 0s 0p], stackcount 1.3 [0c 0q 0f 0s 0p], DProbes 1.3 [0c 0q 0f 0s 0p], tcplife 1.3 [0c 0q 0f 0s 0p], ttysnoop 1.3 [0c 0q 4f 0s 0p], capable 1.3 [0c 0q 0f 0s 0p], bindsnoop 1.2 [0c 0q 0f 0s 0p], tcpconnlat 1.2 [0c 0q 0f 0s 0p], USDT 1.2 [0c 0q 0f 0s 0p], usbmon 1.2 [0c 0q 8f 0s 0p], perf-stat-hist 1.2 [0c 0q 0f 0s 0p], cachetop 1.2 [0c 0q 0f 0s 0p], Perfetto trace processor 1.2 [0c 0q 0f 0s 1p], VizTracer 1.2 [0c 0q 0f 0s 1p], drsnoop 1.2 [0c 0q 0f 0s 0p], biosnoop 1.2 [0c 0q 0f 0s 0p], slabratetop 1.2 [0c 0q 0f 0s 0p], sofdsnoop 1.2 [0c 0q 0f 0s 0p], offcputime 1.2 [0c 0q 0f 0s 0p], dbslower 1.2 [0c 0q 0f 0s 0p], iosnoop 1.2 [0c 0q 0f 0s 0p], wakeup 1.2 [0c 0q 6f 0s 0p], tcpsynbl 1.1 [0c 0q 0f 0s 0p], stacksnoop 1.1 [0c 0q 0f 0s 0p], swapin 1.1 [0c 0q 0f 0s 0p], solisten 1.1 [0c 0q 0f 0s 0p], funcslower 1.1 [0c 0q 0f 0s 0p], runqlen 1.1 [0c 0q 0f 0s 0p], mysqld_qslower 1.1 [0c 0q 0f 0s 0p] ...

## Confirmed lines the scores disagree with (never moved)

- function: leak in the bank, scores say heisenbug (function 0.0* [0c 0q 0f 0s 0p])
- function_graph: leak in the bank, scores say heisenbug (function_graph 1.5 [0c 0q 0f 0s 0p])
- osnoise: race in the bank, scores say heisenbug (osnoise 0.9 [0c 0q 0f 0s 0p])
- timerlat: race in the bank, scores say heisenbug (timerlat 0.8 [0c 0q 0f 0s 0p])
- hwlat: race in the bank, scores say heisenbug (hwlat 0.6 [0c 0q 0f 0s 0p])
- irqsoff: race in the bank, scores say heisenbug (irqsoff 0.9 [0c 0q 0f 0s 0p])

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
