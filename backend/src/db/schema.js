import { pgTable, serial, text, integer, timestamp } from 'drizzle-orm/pg-core';
export const authors = pgTable('authors', {
    id: serial('id').primaryKey(),
    name: text('name').notNull(),
    bio: text('bio'),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),
});
export const books = pgTable('books', {
    id: serial('id').primaryKey(),
    title: text('title').notNull(),
    authorId: integer('author_id').notNull().references(() => authors.id, { onDelete: 'cascade' }),
    description: text('description'),
    publishedYear: integer('published_year'),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),
});
