"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = authorRoutes;
const authorService_1 = require("../services/authorService");
const validation_1 = require("../validation");
async function authorRoutes(fastify) {
    // Get all authors
    fastify.get('/', async (request, reply) => {
        try {
            const authors = await authorService_1.authorService.findAll();
            return authors;
        }
        catch (error) {
            reply.status(500).send({ error: 'Internal server error' });
        }
    });
    // Get author by ID
    fastify.get('/:id', async (request, reply) => {
        const { id } = request.params;
        const authorId = parseInt(id);
        if (isNaN(authorId)) {
            return reply.status(400).send({ error: 'Invalid author ID' });
        }
        const author = await authorService_1.authorService.findOne(authorId);
        if (!author) {
            return reply.status(404).send({ error: 'Author not found' });
        }
        return author;
    });
    // Create author
    fastify.post('/', async (request, reply) => {
        try {
            const validatedData = validation_1.authorSchema.parse(request.body);
            const author = await authorService_1.authorService.create(validatedData);
            return reply.status(201).send(author);
        }
        catch (error) {
            if (error instanceof Error) {
                return reply.status(400).send({ error: error.message });
            }
            reply.status(500).send({ error: 'Internal server error' });
        }
    });
    // Update author
    fastify.put('/:id', async (request, reply) => {
        const { id } = request.params;
        const authorId = parseInt(id);
        if (isNaN(authorId)) {
            return reply.status(400).send({ error: 'Invalid author ID' });
        }
        try {
            const validatedData = validation_1.authorSchema.partial().parse(request.body);
            const author = await authorService_1.authorService.update(authorId, validatedData);
            if (!author) {
                return reply.status(404).send({ error: 'Author not found' });
            }
            return author;
        }
        catch (error) {
            if (error instanceof Error) {
                return reply.status(400).send({ error: error.message });
            }
            reply.status(500).send({ error: 'Internal server error' });
        }
    });
    // Delete author
    fastify.delete('/:id', async (request, reply) => {
        const { id } = request.params;
        const authorId = parseInt(id);
        if (isNaN(authorId)) {
            return reply.status(400).send({ error: 'Invalid author ID' });
        }
        const author = await authorService_1.authorService.delete(authorId);
        if (!author) {
            return reply.status(404).send({ error: 'Author not found' });
        }
        return { message: 'Author deleted successfully' };
    });
}
