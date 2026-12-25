# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: ORM, object-relational, Active Record, persistence.

## orm

13 candidates; 7 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Hibernate ⚠ counts said leak | 8 | 10 | 4 | 0.40 | off-by-one | judge (override) | off-by-one | — |
| Diesel | 0 | 0 | 1 | 0.40 | womm | pin | npe | — |
| Ming | 0 | 0 | 3 | 0.40 | heisenbug | judge | heisenbug | — |
| Java Data Objects | 0 | 1 | 1 | 0.40 | race | judge | race | — |
| OpenJPA ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| EclipseLink | 0 | 0 | 0 | 0.00 | womm | pin | npe | — |
| DataNucleus ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| TopLink ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Morphia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Peewee | 0 | 0 | 0 | 0.00 | womm | pin | npe | — |
| MongoEngine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PynamoDB ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| minidb | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Hibernate (counts said leak, now off-by-one)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## orm
_Name an ORM_

Works on my machine:
- [ ] OpenJPA
- [ ] EclipseLink
- [ ] Java Data Objects
- [ ] DataNucleus
- [ ] TopLink
- [ ] Ming
- [ ] minidb
- [ ] MongoEngine
- [ ] Peewee
- [ ] Diesel
- [ ] other: 

Bit Flip:
- [ ] OpenJPA
- [ ] EclipseLink
- [ ] Java Data Objects
- [ ] Morphia
- [ ] TopLink
- [ ] DataNucleus
- [ ] minidb
- [ ] Ming
- [ ] MongoEngine
- [ ] Peewee
- [ ] PynamoDB
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 22 |
| harvest | done | 5 |
| filter | done | 123 |
| compare | done | 0 |
| escalate | done | 24 |
| merge | done | 8 |
| obvious | done | 21 |
| recall | failed | 70 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

18/20 sampled answers are members (90%); 17/20 also have an acceptable tier. Not members: Castle ActiveRecord (Binds the generic Active Record pattern inside the Castle library, so it is an alias of Active Record, not its own entry.), Yii ActiveRecord (Binds the generic Active Record pattern inside the Yii framework, so it is an alias of Active Record, not its own entry.).

## Pipeline report

Generated 2026-11-29 02:52 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/orm.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (minidb; Diesel, Peewee, EclipseLink): the owner vets them
- scripts/bank/obvious-draft/orm.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 18, pass B kept 18 of 14335 harvested lines |
| obvious coverage | PASS | 6/6 obvious answers accepted |
| head recall | PASS | 59/60 real probe answers playable (98%); 0 Inbox-only, 1 added to the Inbox; misses: upper/db (design/recall/orm-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 17/63 answers have a verified link (27%); prompt link yes |
| precision | PASS | 18/20 sampled answers are members (90%), 17/20 with acceptable tier |
| answer count | PASS | 63 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 10 | 10 |
| Memory leak | 11 | 11 |
| Race condition | 15 | 15 |
| Heisenbug | 18 | 18 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## orm
_Name an ORM_

Works on my machine:
- [ ] OpenJPA
- [ ] EclipseLink
- [ ] Java Data Objects
- [ ] DataNucleus
- [ ] TopLink
- [ ] Ming
- [ ] minidb
- [ ] MongoEngine
- [ ] Peewee
- [ ] Diesel
- [ ] other: 

Bit Flip:
- [ ] OpenJPA
- [ ] EclipseLink
- [ ] Java Data Objects
- [ ] Morphia
- [ ] TopLink
- [ ] DataNucleus
- [ ] minidb
- [ ] Ming
- [ ] MongoEngine
- [ ] Peewee
- [ ] PynamoDB
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 22 |
| harvest | done | 5 |
| filter | done | 123 |
| compare | done | 0 |
| escalate | done | 24 |
| merge | done | 8 |
| obvious | done | 21 |
| recall | done | 9 |
| dupes | done | 0 |
| links | done | 25 |
| precision | done | 24 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:13 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/orm.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:12 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (21): upper/db, Bookshelf, DBIx::Class, DBvolution, Drizzle ORM, Enterprise Objects Framework, FreeSql, Java Persistence API, Kodo, Orator, Qcodo, RedBeanPHP, BeeORM, Bob, gorp, Pop, qbs, reform, rel, xUtils3, OpenRecord.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/orm.md: 1.
- Left for you in the Inbox: 8 (8 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:30 UTC (Sonnet; precision check 9/9)

- Accepted into their suggested tiers as (auto), no source names them (9): Django, Redbean, Java Persistence API (JPA), LiteSQL, TopLink for Smalltalk, Beanie, go-firestorm, go-queryset, SQLBoiler.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/orm.md: 5.
- Left for you in the Inbox: 9 (9 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:32 UTC (Sonnet; precision check 6/7; flagged (stayed in the Inbox): Prisma Client Go (It is the Go client for Prisma, a variant of the Prisma entry (prisma-client-go listed on awesome-go-orms), not a separate ORM; alias of Prisma.))

- Accepted into their suggested tiers as (auto), no source names them (6): JPA, Base One Foundation Component Library, .NET Persistence API, Apache Empire-db, Apache OJB, Batoo JPA.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/orm.md: 0.
- Left for you in the Inbox: 8 (8 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:16 UTC (Sonnet; its 5 unsure to Opus, which answered 4; precision check 6/7; flagged (stayed in the Inbox): CakePHP (CakePHP is a web framework; it contains an ORM but is listed on the Wikipedia ORM list as a framework with ORM. Not named as an ORM by itself; the ORM is part of it. Doubtful, so rejected.))

- Accepted into their suggested tiers as (auto), no source names them (6): WebObjects, beego, Prisma Client Go, relate, web2py, CLSQL.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/orm.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:45 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (26): ActiveAndroid, Beam, DBFlow, Drift, Exposed, GRDB.swift, Isar, JugglingDB, Ktorm, MongoMapper, NPoco, PetaPoco, ROM-rb, RepoDb, Requery, SQLModel, Sequel, Slick, Speedment, Sql2o, Squeryl, Sugar ORM, SwiftData, Typegoose, WatermelonDB, linq2db.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/orm.md: 1.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 03:46 UTC (Sonnet; its 5 unsure to Opus, which answered 5; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (37): Analogue, Apache Torque, Atlas.Orm, CakePHP ORM, Castor, Class::DBI, CocoBase, Cycle ORM, Deepkit ORM, DevExpress XPO, Floor, GLORP, Granite, Hanami Model, Idiorm, InstantObjects, Joist, Korma, MagicalRecord, Mito, Norm, ODB, Orange ORM, Paris, Piccolo, QxOrm, Rose::DB::Object, Sequel::Model, Spot2, SqlSugar, SubSonic, Sutando, TMS Aurelius, Telerik Data Access, Toucan, mORMot, sqlite_orm.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/orm.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:21 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (2): Spot -> Spot2, XPO -> DevExpress XPO.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/orm.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
