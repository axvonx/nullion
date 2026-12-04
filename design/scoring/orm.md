# Scoring: orm (Name an ORM)

62 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (2%) | 1 | 0 |
| npe | 17 (27%) | 17 | 0 |
| leak | 26 (42%) | 26 | 0 |
| race | 2 (3%) | 2 | 0 |
| heisenbug | 16 (26%) | 16 | 0 |

Same tier as today: 62/62 (100%).

## Off-by-one (1)

ActiveRecord 4.5 [858c 28660q 0f 0s]

## Null pointer exception (17)

Entity Framework 4.4 [880c 91793q 0f 0s], Hibernate 4.2 [761c 54q 5f 0s], SQLAlchemy 4.1 [512c 23495q 0f 0s], Django ORM 4.0* [0c 4031q 0f 0s], Sequelize 3.3 [0c 12450q 0f 0s], Eloquent 3.2 [0c 27195q 3f 0s], TypeORM 2.9 [0c 4789q 0f 0s], Mongoose 2.9 [0c 0q 0f 0s], Prisma 2.9 [0c 3759q 1f 0s], GORM 2.9 [0c 4253q 0f 0s], Doctrine 2.9 [0c 17231q 0f 0s], Core Data 2.7 [177c 29182q 0f 0s], NHibernate 2.6 [161c 17518q 0f 0s], Dapper 2.4 [0c 0q 0f 0s], LINQ to SQL 2.3 [0c 14775q 0f 0s], Diesel 2.1 [0c 0q 1f 0s], MongoEngine 2.0 [0c 1819q 0f 0s]

## Memory leak (26)

Room 2.0 [0c 6985q 0f 0s], Ecto 1.9 [0c 1785q 0f 0s], Realm 1.8 [0c 35q 4f 0s], EclipseLink 1.7 [72c 5085q 3f 0s], Mongoid 1.6 [0c 4732q 0f 0s], Objection.js 1.6 [0c 285q 0f 0s], PynamoDB 1.5 [0c 35q 0f 0s], go-pg 1.5 [0c 62q 0f 0s], MikroORM 1.5 [0c 212q 0f 0s], DataMapper 1.4 [232c 1136q 0f 0s], Ebean 1.4 [0c 1106q 0f 0s], GreenDAO 1.4 [0c 594q 0f 0s], Tortoise ORM 1.3 [0c 127q 0f 0s], OpenJPA 1.3 [0c 1091q 3f 0s], Propel 1.3 [0c 1158q 0f 0s], Bookshelf.js 1.3 [0c 593q 0f 0s], SQLObject 1.2 [0c 72q 2f 0s], ObjectBox 1.2 [0c 385q 0f 0s], SeaORM 1.2 [0c 35q 0f 0s], OrmLite 1.1 [0c 1336q 0f 0s], Pony ORM 1.1 [0c 174q 1f 0s], TopLink 1.1 [0c 220q 0f 0s], Cayenne 0.9 [0c 133q 0f 0s], Castle ActiveRecord 0.8 [0c 455q 0f 0s], DataNucleus 0.8 [0c 890q 2f 0s], LLBLGen Pro 0.8 [0c 165q 0f 0s]

## Race condition (2)

Ormar 1.2 [0c 11q 1f 0s], Storm 0.7 [0c 22q 0f 0s]

## Heisenbug (16)

Yii ActiveRecord 1.9 [0c 0q 0f 0s], Peewee 1.7 [0c 0q 1f 0s], Ent 1.6 [0c 0q 1f 0s], Squeal 1.6 [0c 0q 0f 0s], Waterline 1.5 [0c 0q 1f 0s], Objectify 1.5 [0c 0q 0f 0s], Odoo ORM 1.4 [0c 1q 0f 0s], Persistent 1.3 [0c 0q 0f 0s], Beego ORM 1.2 [0c 0q 0f 0s], Java Data Objects 1.2 [109c 0q 0f 0s], Lucid 1.2 [0c 0q 1f 0s], XORM 1.0* [0c 0q 0f 0s], Morphia 1.0 [0c 0q 1f 0s], Bun 0.9 [0c 0q 0f 0s], rbatis 0.8 [0c 0q 0f 0s], Ming 0.0* [0c 0q 11f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
