"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fastify_1 = __importDefault(require("fastify"));
const authorRoutes_1 = __importDefault(require("./routes/authorRoutes"));
const bookRoutes_1 = __importDefault(require("./routes/bookRoutes"));
const cors_1 = __importDefault(require("@fastify/cors"));
const server = (0, fastify_1.default)({ logger: true });
// Register plugins
server.register(cors_1.default, {
    origin: ['http://localhost:3001', 'http://localhost:5173'],
    credentials: true
});
// Register routes
server.register(async (fastify) => {
    fastify.register(authorRoutes_1.default, { prefix: '/api/authors' });
    fastify.register(bookRoutes_1.default, { prefix: '/api/books' });
});
// Health check endpoint
server.get('/health', async (request, reply) => {
    return { status: 'OK', timestamp: new Date().toISOString() };
});
const start = async () => {
    try {
        const port = parseInt(process.env.PORT || '3000');
        await server.listen({ port, host: '0.0.0.0' });
        console.log(`Server listening on port ${port}`);
    }
    catch (err) {
        server.log.error(err);
        process.exit(1);
    }
};
start();
