# Scope: Name a logging library
id: logging-library · by: claude (draft: the owner may veto any line)
subtitle: A whole library, not a single function, syslog, log collectors or tools like Splunk

A software library, framework or facade that a program uses to record leveled diagnostic messages, in any language: Java, Python, Go, Rust, JavaScript, C and C++, .NET, Ruby, PHP, Perl and historical ones. It counts by its project or product name, and a named design it embodies (such as a facade over several backends) counts too. It does not cover the calls a program makes into a library, the formats its output takes, or the systems that collect and display it.

## Sub-kinds
- Java and JVM: log4j (Log4j 2), Logback, tinylog, and the JDK's built-in logging
- Facades and bridges: SLF4J, commons-logging, Rust's log crate, Python's logging module as a backend interface
- Python: the standard logging module, loguru, structlog, Eliot
- Go: logrus, zap, zerolog, glog, slog
- Rust: env_logger, fern, tracing
- JavaScript and TypeScript: winston, pino, Bunyan, log4js
- C and C++: spdlog, glog, log4cplus, log4cxx, Boost.Log, zlog, log4c, plog
- .NET: Serilog, NLog, log4net
- Other languages: Monolog (PHP), Log4r and Semantic Logger (Ruby), Log::Log4perl (Perl)

## In
- Any language, current or historical: a C logging library counts as much as a Java one.
- A library by its project name when that is how people say it (log4j, spdlog, Serilog).
- A named design a logging library embodies, such as a facade or bridge over several backends.

## Out
- Calls and functions: syslog(3), printf-style log calls, logger.info, Go's log.Printf, Java's Logger.getLogger. The API is not the library.
- Protocols, formats and file layouts: syslog (RFC 5424), logfmt, GELF, Common Log Format, the journald binary journal.
- Daemons that write logs: rsyslogd, syslog-ng, systemd-journald (see the unix-daemon scope).
- Log collectors and pipelines: Fluentd, Fluent Bit, Logstash, Vector, Promtail.
- Log viewers and analysis products: journalctl, lnav, Splunk, Graylog, Kibana.
- Config files and symbols: log4j2.xml, logback.xml, RUST_LOG, NLOG.config, log4j-core as an artifact name.
- Error trackers and APM products: Sentry, Datadog, New Relic.
- Debuggers, tracers and profilers: gdb, strace, DTrace, perf.
- Concepts and tools around logs: log levels (debug, warning), log rotation, logrotate.
- A project's own home-grown wrapper, such as "our LogUtil": a one-off instance.

## Examples
- off-by-one: log4j, logrus, winston, Serilog, loguru
- npe: Logback, zap, spdlog, Bunyan, Monolog
- leak: SLF4J, glog, log4cplus, fern, Semantic Logger
- race: commons-logging, log4net, tinylog, Eliot, env_logger
- heisenbug: log4c, zlog, plog, log4cxx, Log4r
