import fastify from 'fastify';
import authorRoutes from './routes/authorRoutes';
import bookRoutes from './routes/bookRoutes';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';

const server = fastify({ logger: true });

// Register plugins
server.register(cors, {
  origin: ['http://localhost:3001', 'http://localhost:5173'],
  credentials: true
});

// Register routes
server.register(async (fastify) => {
  fastify.register(authorRoutes, { prefix: '/api/authors' });
  fastify.register(bookRoutes, { prefix: '/api/books' });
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
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();