"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookService = void 0;
const db_1 = require("../db");
const schema_1 = require("../db/schema");
const drizzle_orm_1 = require("drizzle-orm");
exports.bookService = {
    async findAll() {
        return await db_1.db
            .select({
            book: schema_1.books,
            author: schema_1.authors,
        })
            .from(schema_1.books)
            .leftJoin(schema_1.authors, (0, drizzle_orm_1.eq)(schema_1.books.authorId, schema_1.authors.id));
    },
    async findOne(id) {
        const result = await db_1.db
            .select({
            book: schema_1.books,
            author: schema_1.authors,
        })
            .from(schema_1.books)
            .leftJoin(schema_1.authors, (0, drizzle_orm_1.eq)(schema_1.books.authorId, schema_1.authors.id))
            .where((0, drizzle_orm_1.eq)(schema_1.books.id, id));
        return result[0] ? { ...result[0].book, author: result[0].author } : null;
    },
    async create(data) {
        const result = await db_1.db.insert(schema_1.books).values(data).returning();
        return result[0];
    },
    async update(id, data) {
        const result = await db_1.db
            .update(schema_1.books)
            .set({ ...data, updatedAt: new Date() })
            .where((0, drizzle_orm_1.eq)(schema_1.books.id, id))
            .returning();
        return result[0] || null;
    },
    async delete(id) {
        const result = await db_1.db.delete(schema_1.books).where((0, drizzle_orm_1.eq)(schema_1.books.id, id)).returning();
        return result[0] || null;
    },
};
