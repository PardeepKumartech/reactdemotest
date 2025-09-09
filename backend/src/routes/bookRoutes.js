import { bookService } from '../services/bookService';
import { bookSchema } from '../validation';
export default async function bookRoutes(fastify) {
    // Get all books with author details
    fastify.get('/', async (request, reply) => {
        try {
            const booksWithAuthors = await bookService.findAll();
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
        const book = await bookService.findOne(bookId);
        if (!book) {
            return reply.status(404).send({ error: 'Book not found' });
        }
        return book;
    });
    // Create book
    fastify.post('/', async (request, reply) => {
        try {
            const validatedData = bookSchema.parse(request.body);
            const book = await bookService.create(validatedData);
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
            const validatedData = bookSchema.partial().parse(request.body);
            const book = await bookService.update(bookId, validatedData);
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
        const book = await bookService.delete(bookId);
        if (!book) {
            return reply.status(404).send({ error: 'Book not found' });
        }
        return { message: 'Book deleted successfully' };
    });
}
