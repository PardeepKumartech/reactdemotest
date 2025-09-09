"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = bookRoutes;
const bookService_1 = require("../services/bookService");
const validation_1 = require("../validation");
async function bookRoutes(fastify) {
    // Get all books with author details
    fastify.get('/', async (request, reply) => {
        try {
            const booksWithAuthors = await bookService_1.bookService.findAll();
            return booksWithAuthors.map(({ book, author }) => ({ ...book, author }));
        }
        catch (error) {
            reply.status(500).send({ error: 'Internal server error' });
        }
    });
    // Get book by ID
    fastify.get('/:id', async (request, reply) => {
        const { id } = request.params;
        const bookId = parseInt(id);
        if (isNaN(bookId)) {
            return reply.status(400).send({ error: 'Invalid book ID' });
        }
        const book = await bookService_1.bookService.findOne(bookId);
        if (!book) {
            return reply.status(404).send({ error: 'Book not found' });
        }
        return book;
    });
    // Create book
    fastify.post('/', async (request, reply) => {
        try {
            const validatedData = validation_1.bookSchema.parse(request.body);
            const book = await bookService_1.bookService.create(validatedData);
            return reply.status(201).send(book);
        }
        catch (error) {
            if (error instanceof Error) {
                return reply.status(400).send({ error: error.message });
            }
            reply.status(500).send({ error: 'Internal server error' });
        }
    });
    // Update book
    fastify.put('/:id', async (request, reply) => {
        const { id } = request.params;
        const bookId = parseInt(id);
        if (isNaN(bookId)) {
            return reply.status(400).send({ error: 'Invalid book ID' });
        }
        try {
            const validatedData = validation_1.bookSchema.partial().parse(request.body);
            const book = await bookService_1.bookService.update(bookId, validatedData);
            if (!book) {
                return reply.status(404).send({ error: 'Book not found' });
            }
            return book;
        }
        catch (error) {
            if (error instanceof Error) {
                return reply.status(400).send({ error: error.message });
            }
            reply.status(500).send({ error: 'Internal server error' });
        }
    });
    // Delete book
    fastify.delete('/:id', async (request, reply) => {
        const { id } = request.params;
        const bookId = parseInt(id);
        if (isNaN(bookId)) {
            return reply.status(400).send({ error: 'Invalid book ID' });
        }
        const book = await bookService_1.bookService.delete(bookId);
        if (!book) {
            return reply.status(404).send({ error: 'Book not found' });
        }
        return { message: 'Book deleted successfully' };
    });
}
