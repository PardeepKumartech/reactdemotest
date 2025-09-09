import { z } from 'zod';
export const authorSchema = z.object({
    name: z.string().min(1, 'Name is required'),
    bio: z.string().optional(),
});
export const bookSchema = z.object({
    title: z.string().min(1, 'Title is required'),
    authorId: z.number().int().positive('Author ID must be a positive integer'),
    description: z.string().optional(),
    publishedYear: z.number().int().min(1000).max(new Date().getFullYear()).optional(),
});
