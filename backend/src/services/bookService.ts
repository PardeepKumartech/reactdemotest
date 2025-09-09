import { db } from '../db';
import { books, authors } from '../db/schema';
import { eq, and } from 'drizzle-orm';
import { bookSchema } from '../validation';
import { z } from 'zod';

export type Book = typeof books.$inferSelect & { author?: typeof authors.$inferSelect };
export type CreateBookInput = z.infer<typeof bookSchema>;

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

  async findOne(id: number) {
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

  async create(data: CreateBookInput) {
    const result = await db.insert(books).values(data).returning();
    return result[0];
  },

  async update(id: number, data: Partial<CreateBookInput>) {
    const result = await db
      .update(books)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(books.id, id))
      .returning();
    return result[0] || null;
  },

  async delete(id: number) {
    const result = await db.delete(books).where(eq(books.id, id)).returning();
    return result[0] || null;
  },
};