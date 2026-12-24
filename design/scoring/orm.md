# Scoring: orm (Name an ORM)

166 answers (Bit Flip and Works on my machine left out); 11 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 21 (13%) | 21 | 0 |
| leak | 53 (32%) | 40 | 0 |
| race | 12 (7%) | 42 | 0 |
| heisenbug | 79 (48%) | 62 | 0 |

Same tier as today: 106/166 (64%).

## Off-by-one (1)

ActiveRecord 4.5 [858c 28660q 0f 0s 169p]

## Null pointer exception (21)

Entity Framework 4.4 [880c 91793q 0f 0s 0p], Hibernate 4.2 [761c 54q 5f 0s 0p], SQLAlchemy 4.1 [512c 23495q 0f 0s 394p], Django ORM 4.0* [0c 4031q 0f 0s 95p], Sequelize 3.3 [0c 12450q 0f 0s 26p], Eloquent 3.2 [0c 27195q 3f 0s 5p], JPA 3.1 [0c 0q 0f 0s 0p], Java Persistence API (JPA) 3.0 [0c 3219q 0f 0s 0p], Django 3.0* [0c 313021q 0f 0s 0p], TypeORM 2.9 [0c 4789q 0f 0s 45p], Mongoose 2.9 [0c 0q 0f 0s 0p], Prisma 2.9 [0c 3759q 1f 0s 12p], GORM 2.9 [0c 4253q 0f 0s 36p], Doctrine 2.9 [0c 17231q 0f 0s 0p], Java Persistence API 2.8 [856c 51973q 0f 0s 0p], Core Data 2.7 [177c 29182q 0f 0s 0p], NHibernate 2.6 [161c 17518q 0f 0s 11p], Dapper 2.4 [0c 0q 0f 0s 0p], LINQ to SQL 2.3 [0c 14775q 0f 0s 15p], Diesel 2.1 [0c 0q 1f 0s 0p], MongoEngine 2.0 [0c 1819q 0f 0s 1p]

## Memory leak (53)

Room 2.0 [0c 6985q 0f 0s 0p], Ecto 1.9 [0c 1785q 0f 0s 0p], Realm 1.8 [0c 35q 4f 0s 0p], EclipseLink 1.7 [72c 5085q 3f 0s 2p], SQLModel 1.7 [0c 199q 1f 0s 47p], Mongoid 1.6 [0c 4732q 0f 0s 0p], Objection.js 1.6 [0c 285q 3f 0s 0p], PynamoDB 1.5 [0c 35q 0f 0s 1p], SwiftData 1.5 [0c 416q 0f 0s 66p], Redbean 1.5 [0c 278q 1f 0s 0p], go-pg 1.5 [0c 62q 0f 0s 1p], MikroORM 1.5 [0c 212q 0f 0s 8p], DBIx::Class 1.5 [0c 382q 0f 0s 6p], Ebean 1.4 [22c 1106q 0f 0s 1p], GreenDAO 1.4 [0c 594q 0f 0s 0p], Tortoise ORM 1.3 [0c 127q 0f 0s 4p], web2py 1.3 [0c 2134q 2f 0s 3p], OpenJPA 1.3 [49c 1091q 3f 0s 0p], Propel 1.3 [0c 1158q 0f 0s 0p], Bookshelf.js 1.3 [0c 593q 0f 0s 0p], SQLObject 1.2 [0c 72q 2f 0s 2p], ObjectBox 1.2 [0c 385q 0f 0s 3p], Drizzle ORM 1.2 [0c 12q 0f 0s 101p], linq2db 1.2 [0c 194q 0f 0s 3p], MongoMapper 1.2 [0c 510q 0f 0s 0p], SeaORM 1.2 [0c 35q 0f 0s 21p], Sql2o 1.2 [0c 33q 0f 0s 0p], NPoco 1.2 [0c 94q 0f 0s 0p], OrmLite 1.1 [0c 1336q 0f 0s 1p], gorp 1.1 [0c 39q 0f 0s 0p], DBFlow 1.1 [0c 92q 0f 0s 0p], WatermelonDB 1.1 [0c 49q 0f 0s 6p], Pony ORM 1.1 [0c 174q 1f 0s 4p], GRDB.swift 1.1 [0c 55q 0f 0s 2p], Korma 1.1 [0c 70q 0f 0s 0p], TopLink 1.1 [70c 220q 0f 0s 4p], Sugar ORM 1.1 [0c 250q 0f 0s 0p], Typegoose 1.0 [0c 153q 0f 0s 2p], beego 1.0 [0c 288q 0f 0s 0p], Telerik Data Access 1.0 [0c 142q 0f 0s 0p], PetaPoco 1.0 [0c 430q 0f 0s 0p], ActiveAndroid 1.0 [0c 231q 0f 0s 0p], Isar 1.0 [0c 92q 0f 0s 0p], MagicalRecord 0.9 [0c 872q 0f 0s 0p], Cayenne 0.9 [0c 133q 0f 0s 0p], WebObjects 0.9 [737c 60q 1f 0s 42p], Castle ActiveRecord 0.8 [0c 455q 0f 0s 0p], DataNucleus 0.8 [26c 890q 2f 0s 0p], Squeryl 0.8 [0c 200q 0f 0s 0p], Idiorm 0.8 [0c 77q 0f 0s 1p], LLBLGen Pro 0.8 [0c 165q 0f 0s 0p], JugglingDB 0.6 [0c 34q 0f 0s 0p], CLSQL 0.3 [0c 35q 1f 0s 0p]

## Race condition (12)

Class::DBI 1.3 [0c 15q 0f 0s 0p], SQLBoiler 1.2 [0c 26q 3f 0s 0p], Ormar 1.2 [0c 11q 1f 0s 0p], Apache Torque 0.8 [0c 18q 11f 0s 0p], ROM-rb 0.8 [0c 13q 1f 0s 3p], Hanami Model 0.8 [0c 15q 0f 0s 0p], Storm 0.7 [0c 22q 0f 0s 0p], Rose::DB::Object 0.7 [0c 25q 0f 0s 0p], Speedment 0.7 [0c 19q 0f 0s 0p], mORMot 0.6 [0c 25q 0f 0s 2p], Qcodo 0.5 [0c 22q 0f 0s 0p], Granite 0.5 [0c 0q 32f 0s 0p]

## Heisenbug (79)

Yii ActiveRecord 1.9 [0c 0q 0f 0s 0p], CakePHP ORM 1.9 [0c 0q 0f 0s 0p], Beam 1.9 [0c 0q 1f 0s 0p], Sequel 1.8 [0c 0q 1f 0s 0p], Peewee 1.7 [0c 0q 1f 0s 0p], Ent 1.6 [0c 0q 1f 0s 2p], Pop 1.6 [0c 0q 0f 0s 0p], Squeal 1.6 [0c 0q 0f 0s 0p], Slick 1.5 [0c 0q 0f 0s 0p], Waterline 1.5 [0c 0q 1f 0s 0p], Objectify 1.5 [0c 0q 0f 0s 0p], Odoo ORM 1.4 [0c 1q 0f 0s 0p], DataMapper 1.4 [232c 0q 0f 0s 0p], Bookshelf 1.4 [0c 0q 1f 0s 0p], Drift 1.3 [0c 0q 5f 0s 0p], Persistent 1.3 [0c 0q 0f 0s 0p], Exposed 1.3 [0c 0q 0f 0s 1p], Beego ORM 1.2 [0c 0q 0f 0s 0p], SubSonic 1.2 [0c 0q 5f 0s 0p], RedBeanPHP 1.2 [0c 0q 0f 0s 1p], Lucid 1.2 [0c 0q 1f 0s 0p], Piccolo 1.1 [0c 0q 2f 0s 0p], xUtils3 1.1 [0c 0q 0f 0s 0p], RepoDb 1.1 [0c 8q 0f 0s 0p], DevExpress XPO 1.1 [0c 0q 0f 0s 0p], SqlSugar 1.1 [0c 0q 0f 0s 0p], Prisma Client Go 1.1 [0c 0q 0f 0s 0p], Beanie 1.0 [0c 0q 1f 0s 0p], XORM 1.0* [0c 0q 0f 0s 1p], FreeSql 1.0 [0c 0q 0f 0s 2p], Morphia 1.0 [0c 0q 1f 0s 0p], ODB 1.0 [0c 0q 0f 0s 0p], sqlite_orm 0.9 [0c 0q 5f 0s 0p], Bun 0.9 [0c 0q 0f 0s 0p], upper/db 0.9 [0c 0q 0f 0s 0p], Castor 0.8 [11c 0q 0f 0s 0p], Requery 0.8 [0c 0q 0f 0s 0p], Cycle ORM 0.8 [0c 0q 0f 0s 0p], Analogue 0.8 [0c 0q 0f 0s 0p], Enterprise Objects Framework 0.8 [0c 0q 0f 0s 1p], rbatis 0.8 [0c 0q 0f 0s 0p], Mito 0.8 [0c 0q 0f 0s 0p], Ktorm 0.7 [0c 9q 0f 0s 0p], Orator 0.7 [0c 0q 0f 0s 0p], Floor 0.7 [0c 0q 0f 0s 0p], Atlas.Orm 0.6 [0c 0q 0f 0s 0p], TMS Aurelius 0.6 [0c 0q 0f 0s 0p], GLORP 0.6 [0c 0q 0f 0s 7p], DBvolution 0.6 [0c 0q 0f 0s 0p], InstantObjects 0.6 [0c 7q 0f 0s 0p], QxOrm 0.5 [0c 9q 2f 0s 0p], Spot2 0.5 [0c 0q 0f 0s 0p], qbs 0.5 [0c 0q 0f 0s 0p], Apache OJB 0.5 [49c 0q 0f 0s 0p], OpenRecord 0.5 [0c 0q 0f 0s 0p], CocoBase 0.5 [0c 0q 0f 0s 0p], Orange ORM 0.5 [0c 0q 0f 0s 1p], minidb 0.5 [0c 0q 2f 0s 0p], Toucan 0.5 [0c 0q 0f 0s 0p], Apache Empire-db 0.5 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
