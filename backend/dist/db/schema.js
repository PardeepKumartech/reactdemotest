"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.books = exports.authors = void 0;
const pg_core_1 = require("drizzle-orm/pg-core");
exports.authors = (0, pg_core_1.pgTable)('authors', {
    id: (0, pg_core_1.serial)('id').primaryKey(),
    name: (0, pg_core_1.text)('name').notNull(),
    bio: (0, pg_core_1.text)('bio'),
    createdAt: (0, pg_core_1.timestamp)('created_at').defaultNow(),
    updatedAt: (0, pg_core_1.timestamp)('updated_at').defaultNow(),
});
exports.books = (0, pg_core_1.pgTable)('books', {
    id: (0, pg_core_1.serial)('id').primaryKey(),
    title: (0, pg_core_1.text)('title').notNull(),
    authorId: (0, pg_core_1.integer)('author_id').notNull().references(() => exports.authors.id, { onDelete: 'cascade' }),
    description: (0, pg_core_1.text)('description'),
    publishedYear: (0, pg_core_1.integer)('published_year'),
    createdAt: (0, pg_core_1.timestamp)('created_at').defaultNow(),
    updatedAt: (0, pg_core_1.timestamp)('updated_at').defaultNow(),
});
