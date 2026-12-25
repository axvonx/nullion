# Scoring: logging-library (Name a logging library)

156 answers (Bit Flip and Works on my machine left out); 16 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 22 (14%) | 22 | 0 |
| leak | 18 (12%) | 18 | 0 |
| race | 17 (11%) | 17 | 0 |
| heisenbug | 97 (62%) | 97 | 0 |

Same tier as today: 156/156 (100%).

## Off-by-one (2)

Python logging module 4.6 [0c 912q 4f 0s 0p], log4j 4.4 [4460c 9639q 16f 3644s 200p]

## Null pointer exception (22)

SLF4J 3.5 [0c 3332q 0f 0s 21p], winston 3.3 [0c 948q 0f 0s 0p], Logback 3.3 [0c 3705q 8f 3244s 17p], Apache Commons Logging 3.0 [0c 234q 0f 0s 0p], zap 2.8 [0c 62q 0f 0s 3p], java.util.logging 2.8 [0c 656q 0f 0s 3p], log4net 2.7 [0c 4005q 11f 0s 4p], Microsoft.Extensions.Logging 2.6 [0c 54q 0f 0s 4p], pino 2.6 [0c 0q 2f 0s 0p], consola 2.5 [0c 0q 0f 0s 0p], logrus 2.5 [0c 40q 0f 0s 8p], Monolog 2.5 [0c 519q 0f 0s 19p], glog 2.4 [0c 145q 38f 7369s 8p], log4js 2.4 [0c 0q 0f 0s 2p], NLog 2.3 [0c 2849q 1f 0s 20p], spdlog 2.2 [0c 131q 46f 29849s 5p], Serilog 2.2 [0c 2338q 0f 0s 6p], Bunyan 2.1 [0c 113q 2f 7205s 0p], loguru 2.0 [0c 53q 8f 0s 13p], zerolog 2.0 [0c 11q 0f 0s 6p], log 2.0* [0c 0q 0f 0s 0p], loglevel 2.0 [0c 87q 0f 0s 0p]

## Memory leak (18)

log4cxx 2.0 [0c 179q 29f 304s 1p], Android Log 2.0 [0c 78q 0f 0s 0p], Common.Logging 1.9 [0c 86q 0f 0s 0p], Log::Log4perl 1.6 [0c 111q 1f 0s 0p], structlog 1.6 [0c 58q 0f 0s 10p], JBoss Logging 1.6 [0c 87q 9f 46s 0p], log4cpp 1.5 [0c 53q 28f 0s 1p], Boost.Log 1.4 [0c 342q 0f 0s 0p], log4php 1.4 [0c 92q 0f 0s 0p], ELMAH 1.3 [0c 965q 0f 0s 1p], log4cplus 1.2 [0c 136q 33f 1724s 0p], CocoaLumberjack 1.2 [0c 126q 0f 0s 2p], Log4r 1.1 [0c 56q 0f 0s 0p], binlog 1.1 [0c 62q 1f 0s 0p], tinylog 1.1 [0c 47q 1f 776s 0p], OCaml Logs 0.8 [0c 47566q 17f 93s 0p], Perf4J 0.7 [0c 48q 0f 0s 0p], Pantheios 0.6 [0c 44q 0f 0s 0p]

## Race condition (17)

rlog 1.5 [0c 0q 22f 0s 0p], scala-logging 1.4 [0c 10q 0f 0s 0p], Easylogging++ 1.3 [0c 16q 0f 0s 1p], zlog 1.2 [0c 0q 7f 2567s 0p], Logging Application Block 1.2 [0c 29q 0f 0s 0p], Flogger 1.2 [0c 0q 1f 1480s 0p], NSLogger 1.2 [0c 2q 1f 4971s 0p], Kermit 1.1 [0c 29q 0f 0s 0p], log4c 1.1 [0c 14q 20f 0s 0p], kotlin-logging 1.0 [0c 12q 0f 0s 0p], lager 1.0* [0c 0q 32f 771s 0p], plog 1.0 [0c 0q 28f 2604s 0p], log.c 1.0* [0c 0q 2f 3587s 0p], XCGLogger 0.9 [0c 28q 0f 0s 0p], fmtlog 0.8 [0c 0q 2f 1037s 0p], liblogging 0.8 [0c 0q 23f 32s 0p], Logfire 0.8 [0c 0q 0f 0s 34p]

## Heisenbug (97)

env_logger 2.0 [0c 0q 0f 0s 3p], npmlog 1.9 [0c 0q 0f 0s 1p], log4rs 1.8 [0c 0q 0f 0s 1p], Timber 1.7 [0c 0q 1f 0s 0p], go-kit/log 1.7 [0c 0q 0f 0s 0p], Abseil Logging 1.6 [0c 0q 0f 0s 1p], onelog 1.6 [0c 0q 0f 0s 0p], klog 1.6 [0c 2q 0f 0s 0p], defmt 1.6 [0c 0q 0f 0s 7p], Elixir Logger 1.5 [0c 0q 0f 0s 0p], Lograge 1.5 [0c 0q 0f 0s 0p], Log4s 1.5 [0c 0q 0f 0s 0p], Timbre 1.4 [0c 0q 1f 0s 0p], quill 1.4 [0c 0q 0f 0s 0p], simplelog 1.4 [0c 0q 0f 0s 0p], go-log 1.4 [0c 3q 0f 0s 0p], Logbook 1.3 [0c 0q 1f 0s 0p], JBoss LogManager 1.3 [0c 0q 6f 0s 0p], seelog 1.3 [0c 0q 0f 0s 0p], Semantic Logger 1.3 [0c 1q 0f 0s 0p], System.Logger 1.2 [0c 0q 0f 0s 0p], tracing 1.2 [633c 0q 0f 0s 0p], systemd-journal-logger 1.2 [0c 0q 0f 0s 0p], g3log 1.2 [0c 0q 7f 963s 0p], roarr 1.2 [0c 1q 0f 0s 0p], tint 1.2 [0c 0q 0f 0s 0p], logr 1.2 [0c 0q 1f 0s 0p], pretty_env_logger 1.2 [0c 0q 0f 0s 0p], tslog 1.2 [0c 2q 0f 0s 0p], python-json-logger 1.2 [0c 0q 15f 280s 0p], structured-logger 1.1 [0c 0q 0f 0s 0p], spdlog-rs 1.1 [0c 0q 0f 0s 0p], tools.logging 1.1 [0c 0q 1f 410s 0p], reload4j 1.1 [0c 3q 4f 0s 1p], SwiftyBeaver 1.1 [0c 5q 0f 0s 0p], apex/log 1.1 [0c 0q 0f 0s 0p], slog 1.0* [0c 0q 1f 0s 0p], Eliot 1.0* [0c 0q 2f 0s 0p], swift-log 1.0 [0c 0q 0f 0s 0p], log15 1.0* [0c 0q 0f 0s 0p], Signale 1.0 [0c 0q 0f 0s 0p], Log::Any 1.0 [0c 0q 0f 0s 0p], charmbracelet/log 1.0 [0c 0q 0f 0s 3p], PEAR Log 1.0 [0c 0q 0f 0s 0p], MinLog 1.0 [0c 0q 0f 0s 0p], go-logging 1.0 [0c 0q 0f 0s 0p], js-logger 0.9 [0c 0q 0f 0s 0p], phuslu/log 0.9 [0c 0q 0f 0s 0p], picologging 0.9 [0c 0q 0f 0s 2p], hslogger 0.9 [0c 3q 1f 0s 0p], log4cats 0.9 [0c 0q 0f 0s 0p], LibLog 0.9 [0c 7q 1f 0s 0p], KLogger 0.9 [0c 0q 1f 0s 0p], ZLogger 0.8 [0c 0q 0f 0s 0p], simple_logger 0.8 [0c 0q 1f 10s 0p], Avalon LogKit 0.8 [0c 0q 7f 0s 0p], hclog 0.8 [0c 0q 0f 0s 0p], Log::Dispatch 0.8 [0c 0q 0f 0s 0p], std-logger 0.8 [0c 0q 0f 0s 1p], Willow 0.8 [0c 0q 2f 282s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
