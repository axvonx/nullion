# Scope: Name an ORM
id: orm · by: claude (draft: the owner may veto any line)

A library or framework that maps database rows to program objects and back, so code works with models and queries instead of hand-written SQL. Counts in any language and any era, including micro-ORMs, ODMs for document stores, and the named patterns and frameworks people use as ORMs. Judged by the name people say for the tool, not by its API.

## Sub-kinds
- full ORMs: Hibernate, SQLAlchemy, ActiveRecord, Entity Framework, Doctrine, Sequelize
- micro-ORMs: Dapper, Ormlite, Peewee, Ebean
- Go and Rust ORMs: GORM, XORM, Bun, Ent, Diesel, SeaORM
- JVM and .NET ORMs: EclipseLink, OpenJPA, DataNucleus, Cayenne, NHibernate, LLBLGen Pro
- TypeScript and JavaScript ORMs: TypeORM, Prisma, MikroORM, Objection.js, Waterline
- ODMs for document stores: Mongoose, Mongoid, Objectify
- functional-language ORMs: Persistent (Haskell), Squeal (Haskell), Ecto (Elixir)
- mobile and embedded object stores: Core Data, Room, Realm, ObjectBox

## In
- Any named ORM, micro-ORM, ODM or object-persistence framework, current or historical, in any language.
- A pattern or framework named as the ORM design (Active Record, Data Mapper, when people say "the Active Record ORM").
- An ORM by its library or project name when that is how people say it (Hibernate, not "hibernate-core").

## Out
- Query builders and SQL-first mappers: jOOQ, Knex, Kysely, Squirrel, MyBatis.
- Database drivers and connectors: psycopg2, JDBC, node-postgres, libpq.
- Database engines and storage: PostgreSQL, SQLite, MongoDB.
- ORM API calls and methods: `save()`, `find_by`, `session.merge`.
- Annotations, config files and generated classes: `@Entity`, `hibernate.cfg.xml`, `schema.prisma`.
- The generic term "model" or "entity" with no library named.

## Examples
- off-by-one: Hibernate, ActiveRecord, SQLAlchemy, Entity Framework, Sequelize
- npe: Peewee, Ebean, GORM, Doctrine, MikroORM
- leak: DataNucleus, OpenJPA, Cayenne, Propel, LLBLGen Pro
- race: Mongoose, Mongoid, Waterline, Objectify, Ecto
- heisenbug: Squeal, Bun, XORM, ObjectBox, Ormlite
