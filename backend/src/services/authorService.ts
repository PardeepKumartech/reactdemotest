import { db } from '../db';
import { authors } from '../db/schema';
import { eq } from 'drizzle-orm';
import { authorSchema } from '../validation';
import { z } from 'zod';

export type Author = typeof authors.$inferSelect;
export type CreateAuthorInput = z.infer<typeof authorSchema>;

export const authorService = {
  async findAll() {
    return await db.select().from(authors);
  },

  async findOne(id: number) {
    const result = await db.select().from(authors).where(eq(authors.id, id));
    return result[0] || null;
  },

  async create(data: CreateAuthorInput) {
    const result = await db.insert(authors).values(data).returning();
    return result[0];
  },

  async update(id: number, data: Partial<CreateAuthorInput>) {
    const result = await db
      .update(authors)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(authors.id, id))
      .returning();
    return result[0] || null;
  },

  async delete(id: number) {
    const result = await db.delete(authors).where(eq(authors.id, id)).returning();
    return result[0] || null;
  },
};