# Scoring: logging-library (Name a logging library)

72 answers (Bit Flip and Works on my machine left out); 6 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 22 (31%) | 22 | 0 |
| leak | 8 (11%) | 8 | 0 |
| race | 9 (12%) | 9 | 0 |
| heisenbug | 31 (43%) | 31 | 0 |

Same tier as today: 72/72 (100%).

## Off-by-one (2)

Python logging module 4.6 [0c 912q 4f 0s], log4j 4.4 [4460c 9639q 16f 3644s]

## Null pointer exception (22)

SLF4J 3.5 [0c 3332q 0f 0s], winston 3.3 [0c 948q 0f 0s], Logback 3.3 [0c 3705q 8f 3244s], Apache Commons Logging 3.0 [0c 234q 0f 0s], zap 2.8 [0c 62q 0f 0s], java.util.logging 2.8 [0c 656q 0f 0s], log4net 2.7 [0c 4005q 11f 0s], Microsoft.Extensions.Logging 2.6 [0c 54q 0f 0s], pino 2.6 [0c 0q 2f 0s], consola 2.5 [0c 0q 0f 0s], logrus 2.5 [0c 40q 0f 0s], Monolog 2.5 [0c 519q 0f 0s], glog 2.4 [0c 145q 38f 7369s], log4js 2.4 [0c 0q 0f 0s], NLog 2.3 [0c 2849q 1f 0s], spdlog 2.2 [0c 131q 46f 29849s], Serilog 2.2 [0c 2338q 0f 0s], Bunyan 2.1 [0c 113q 2f 7205s], loguru 2.0 [0c 53q 8f 0s], zerolog 2.0 [0c 11q 0f 0s], log 2.0* [0c 0q 0f 0s], loglevel 2.0 [0c 87q 0f 0s]

## Memory leak (8)

log4cxx 2.0 [0c 179q 29f 304s], Log::Log4perl 1.6 [0c 111q 1f 0s], structlog 1.6 [0c 58q 0f 0s], log4cpp 1.5 [0c 53q 28f 0s], Boost.Log 1.4 [0c 342q 0f 0s], log4cplus 1.2 [0c 136q 33f 1724s], Log4r 1.1 [0c 56q 0f 0s], tinylog 1.1 [0c 47q 1f 776s]

## Race condition (9)

rlog 1.5 [0c 0q 22f 0s], scala-logging 1.4 [0c 10q 0f 0s], Easylogging++ 1.3 [0c 16q 0f 0s], zlog 1.2 [0c 0q 7f 2567s], Flogger 1.2 [0c 0q 1f 1480s], log4c 1.1 [0c 14q 20f 0s], lager 1.0* [0c 0q 32f 771s], plog 1.0 [0c 0q 28f 2604s], liblogging 0.8 [0c 0q 23f 32s]

## Heisenbug (31)

env_logger 2.0 [0c 0q 0f 0s], log4rs 1.8 [0c 0q 0f 0s], go-kit/log 1.7 [0c 0q 0f 0s], klog 1.6 [0c 2q 0f 0s], quill 1.4 [0c 0q 0f 0s], Logbook 1.3 [0c 0q 1f 0s], JBoss LogManager 1.3 [0c 0q 6f 0s], seelog 1.3 [0c 0q 0f 0s], Semantic Logger 1.3 [0c 1q 0f 0s], tracing 1.2 [633c 0q 0f 0s], g3log 1.2 [0c 0q 7f 963s], logr 1.2 [0c 0q 1f 0s], tslog 1.2 [0c 2q 0f 0s], reload4j 1.1 [0c 3q 4f 0s], slog 1.0* [0c 0q 1f 0s], Eliot 1.0* [0c 0q 2f 0s], Log::Any 1.0 [0c 0q 0f 0s], PEAR Log 1.0 [0c 0q 0f 0s], Avalon LogKit 0.8 [0c 0q 7f 0s], hclog 0.8 [0c 0q 0f 0s], Log::Dispatch 0.8 [0c 0q 0f 0s], Twiggy 0.7 [0c 0q 0f 0s], flexi_logger 0.7 [0c 0q 0f 0s], LuaLogging 0.7 [0c 0q 7f 69s], console_bridge 0.7 [0c 0q 19f 24s], Horde_Log 0.6 [0c 0q 0f 0s], Log::LogLite 0.5 [0c 0q 0f 0s], vanessa_logger 0.5 [0c 0q 10f 0s], osgi-service-log 0.4 [0c 0q 2f 0s], log4shib 0.0* [0c 0q 11f 0s], fern 0.0* [0c 0q 1f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
