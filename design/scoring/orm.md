# Scoring: orm (Name an ORM)

62 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (2%) | 1 | 0 |
| npe | 17 (27%) | 17 | 0 |
| leak | 25 (40%) | 25 | 0 |
| race | 2 (3%) | 2 | 0 |
| heisenbug | 17 (27%) | 17 | 0 |

Same tier as today: 62/62 (100%).

## Off-by-one (1)

ActiveRecord 4.5 [858c 28660q 0f 0s 169p]

## Null pointer exception (17)

Entity Framework 4.4 [880c 91793q 0f 0s 0p], Hibernate 4.2 [761c 54q 5f 0s 0p], SQLAlchemy 4.1 [512c 23495q 0f 0s 394p], Django ORM 4.0* [0c 4031q 0f 0s 95p], Sequelize 3.3 [0c 12450q 0f 0s 26p], Eloquent 3.2 [0c 27195q 3f 0s 5p], TypeORM 2.9 [0c 4789q 0f 0s 45p], Mongoose 2.9 [0c 0q 0f 0s 0p], Prisma 2.9 [0c 3759q 1f 0s 12p], GORM 2.9 [0c 4253q 0f 0s 36p], Doctrine 2.9 [0c 17231q 0f 0s 0p], Core Data 2.7 [177c 29182q 0f 0s 0p], NHibernate 2.6 [161c 17518q 0f 0s 11p], Dapper 2.4 [0c 0q 0f 0s 0p], LINQ to SQL 2.3 [0c 14775q 0f 0s 15p], Diesel 2.1 [0c 0q 1f 0s 0p], MongoEngine 2.0 [0c 1819q 0f 0s 1p]

## Memory leak (25)

Room 2.0 [0c 6985q 0f 0s 0p], Ecto 1.9 [0c 1785q 0f 0s 0p], Realm 1.8 [0c 35q 4f 0s 0p], EclipseLink 1.7 [72c 5085q 3f 0s 2p], Mongoid 1.6 [0c 4732q 0f 0s 0p], Objection.js 1.6 [0c 285q 0f 0s 0p], PynamoDB 1.5 [0c 35q 0f 0s 1p], go-pg 1.5 [0c 62q 0f 0s 1p], MikroORM 1.5 [0c 212q 0f 0s 8p], Ebean 1.4 [0c 1106q 0f 0s 1p], GreenDAO 1.4 [0c 594q 0f 0s 0p], Tortoise ORM 1.3 [0c 127q 0f 0s 4p], OpenJPA 1.3 [0c 1091q 3f 0s 0p], Propel 1.3 [0c 1158q 0f 0s 0p], Bookshelf.js 1.3 [0c 593q 0f 0s 0p], SQLObject 1.2 [0c 72q 2f 0s 2p], ObjectBox 1.2 [0c 385q 0f 0s 3p], SeaORM 1.2 [0c 35q 0f 0s 21p], OrmLite 1.1 [0c 1336q 0f 0s 1p], Pony ORM 1.1 [0c 174q 1f 0s 4p], TopLink 1.1 [0c 220q 0f 0s 4p], Cayenne 0.9 [0c 133q 0f 0s 0p], Castle ActiveRecord 0.8 [0c 455q 0f 0s 0p], DataNucleus 0.8 [0c 890q 2f 0s 0p], LLBLGen Pro 0.8 [0c 165q 0f 0s 0p]

## Race condition (2)

Ormar 1.2 [0c 11q 1f 0s 0p], Storm 0.7 [0c 22q 0f 0s 0p]

## Heisenbug (17)

Yii ActiveRecord 1.9 [0c 0q 0f 0s 0p], Peewee 1.7 [0c 0q 1f 0s 0p], Ent 1.6 [0c 0q 1f 0s 2p], Squeal 1.6 [0c 0q 0f 0s 0p], Waterline 1.5 [0c 0q 1f 0s 0p], Objectify 1.5 [0c 0q 0f 0s 0p], Odoo ORM 1.4 [0c 1q 0f 0s 0p], DataMapper 1.4 [232c 0q 0f 0s 0p], Persistent 1.3 [0c 0q 0f 0s 0p], Beego ORM 1.2 [0c 0q 0f 0s 0p], Lucid 1.2 [0c 0q 1f 0s 0p], XORM 1.0* [0c 0q 0f 0s 1p], Morphia 1.0 [0c 0q 1f 0s 0p], Bun 0.9 [0c 0q 0f 0s 0p], rbatis 0.8 [0c 0q 0f 0s 0p], minidb 0.5 [0c 0q 2f 0s 0p], Ming 0.0* [0c 0q 11f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
