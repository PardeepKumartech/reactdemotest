"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookSchema = exports.authorSchema = void 0;
const zod_1 = require("zod");
exports.authorSchema = zod_1.z.object({
    name: zod_1.z.string().min(1, 'Name is required'),
    bio: zod_1.z.string().optional(),
});
exports.bookSchema = zod_1.z.object({
    title: zod_1.z.string().min(1, 'Title is required'),
    authorId: zod_1.z.number().int().positive('Author ID must be a positive integer'),
    description: zod_1.z.string().optional(),
    publishedYear: zod_1.z.number().int().min(1000).max(new Date().getFullYear()).optional(),
});
