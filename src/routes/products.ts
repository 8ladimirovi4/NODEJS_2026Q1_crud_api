import type { FastifyInstance, FastifyPluginOptions } from 'fastify';
import { createProduct, getAllProducts, getProductById } from '../services/products.js';
import { productIdParams, productBodySchema } from '../schemas/products.js';
import type { CreateProductInput } from '../types/product.js';

export function productsRoutes(app: FastifyInstance, _opts: FastifyPluginOptions): void {
  app.get('/', async (_request, reply) => {
    //add await when start:multi will be implemented
    return reply.code(200).send(getAllProducts());
  });
  app.get<{
    Params: { productId: string };
  }>(
    '/:productId',
    {
      schema: {
        params: productIdParams,
      },
    },
    async (request, reply) => {
      const { productId } = request.params;
      const product = getProductById(productId);
      if (!product) return reply.notFound('Product not found');

      return reply.code(200).send(product);
    }
  );
  app.post<{
    Body: CreateProductInput;
  }>('/', { schema: { body: productBodySchema } }, async (request, reply) => {
    const product = createProduct(request.body);
    return reply.code(201).send(product);
  });
}
