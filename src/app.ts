import Fastify, { FastifyInstance, FastifyServerOptions } from 'fastify';

export function buildApp(opts: FastifyServerOptions = {}): FastifyInstance {
  const app = Fastify(opts);

  // app.register(cors);
  // app.register(routes)

  return app;
}
