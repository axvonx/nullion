# Scope: Name a timekeeping bug
id: timekeeping-bug · by: claude (draft: the owner may veto any line)

A named real bug in how software stores, counts or computes dates and times, including rollover problems where a year, week or counter wraps past its range. Name the bug or its family (the event, the rollover, the bug class), not one occurrence. Time zones, daylight-saving rules and clock hardware are outside it.

## Sub-kinds
- date-field rollover: two-digit or fixed-width year fields that wrap, such as Y2K and the Y2K22 bug
- binary counter overflow: 32-bit time counters or tick counters that run out, such as Y2038 (32-bit time_t), the NTP era rollover in 2036, and the Windows NT 49.7-day tick counter
- week-counter rollover: GPS week counters that wrap at 1024 weeks, such as the 1999 and 2019 GPS week rollovers
- leap time: leap seconds and leap years mishandled, such as the 2012 leap second and the Zune leap-year freeze of 2008
- clock arithmetic drift: time values that accumulate error over runtime, such as the 1991 Patriot missile failure at Dhahran

## In
- Named events and named bug families in any software, current or historical, that a reference or press account calls a date, time, leap or rollover bug.
- Rollover and wraparound problems in counters that represent time, including those that are named after the year or date they hit.

## Out
- Time zones, tzdata errors and daylight-saving transitions, even when they cause wrong times.
- Clock hardware: RTC chips, crystal oscillator drift, battery failures.
- Calendar and scheduling app features, and cron or at jobs that merely run late.
- API, function and type names (strftime, time_t, gettimeofday, the tm struct) as bugs in their own right.
- Generic bug classes with no time-specific name (off-by-one, race condition, memory leak) unless a named time bug uses them.
- Single unnamed incidents, such as one wrong timestamp in one log.

## Examples
- off-by-one: Zune leap-year freeze
- npe: Y2K22 bug
- leak: Windows NT 49.7-day rollover
- race: 2012 leap second
- heisenbug: Cloudflare 2017 leap second
