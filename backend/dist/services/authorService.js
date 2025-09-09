"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorService = void 0;
const db_1 = require("../db");
const schema_1 = require("../db/schema");
const drizzle_orm_1 = require("drizzle-orm");
exports.authorService = {
    async findAll() {
        return await db_1.db.select().from(schema_1.authors);
    },
    async findOne(id) {
        const result = await db_1.db.select().from(schema_1.authors).where((0, drizzle_orm_1.eq)(schema_1.authors.id, id));
        return result[0] || null;
    },
    async create(data) {
        const result = await db_1.db.insert(schema_1.authors).values(data).returning();
        return result[0];
    },
    async update(id, data) {
        const result = await db_1.db
            .update(schema_1.authors)
            .set({ ...data, updatedAt: new Date() })
            .where((0, drizzle_orm_1.eq)(schema_1.authors.id, id))
            .returning();
        return result[0] || null;
    },
    async delete(id) {
        const result = await db_1.db.delete(schema_1.authors).where((0, drizzle_orm_1.eq)(schema_1.authors.id, id)).returning();
        return result[0] || null;
    },
};
