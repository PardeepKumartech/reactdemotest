import { db } from '../db';
import { books, authors } from '../db/schema';
import { eq } from 'drizzle-orm';
export const bookService = {
    async findAll() {
        return await db
            .select({
            book: books,
            author: authors,
        })
            .from(books)
            .leftJoin(authors, eq(books.authorId, authors.id));
    },
    async findOne(id) {
        const result = await db
            .select({
            book: books,
            author: authors,
        })
            .from(books)
            .leftJoin(authors, eq(books.authorId, authors.id))
            .where(eq(books.id, id));
        return result[0] ? { ...result[0].book, author: result[0].author } : null;
    },
    async create(data) {
        const result = await db.insert(books).values(data).returning();
        return result[0];
    },
    async update(id, data) {
        const result = await db
            .update(books)
            .set({ ...data, updatedAt: new Date() })
            .where(eq(books.id, id))
            .returning();
        return result[0] || null;
    },
    async delete(id) {
        const result = await db.delete(books).where(eq(books.id, id)).returning();
        return result[0] || null;
    },
};
