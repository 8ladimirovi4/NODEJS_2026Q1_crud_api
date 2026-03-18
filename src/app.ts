import Fastify, { FastifyInstance, FastifyServerOptions } from 'fastify';
import sensible from '@fastify/sensible';
import { config } from './config/index.js';
import { productsRoutes } from './routes/products.js';

interface ServerError {
  statusCode?: number;
  message?: string;
}

export async function buildApp(opts: FastifyServerOptions = {}): Promise<FastifyInstance> {
  const app = Fastify(opts);
  const { API_PREFIX } = config;

  await app.register(sensible);

  app.setNotFoundHandler((_request, reply) => {
    reply.notFound('This is not the web page you are looking for');
  });

  app.setErrorHandler((error: ServerError, _request, reply) => {
    const statusCode = error.statusCode ?? 500;
    reply.status(statusCode).send({
      statusCode,
      error: error.message || 'Internal Server Error',
    });
  });

  app.register(productsRoutes, { prefix: `${API_PREFIX}/products` });

  return app;
}
