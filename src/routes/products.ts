import type { FastifyInstance, FastifyPluginOptions } from 'fastify';
import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from '../services/products.js';
import { productIdParams, productBodySchema, updateProductSchema } from '../schemas/products.js';
import type { CreateProductInput, UpdateProductInput } from '../types/product.js';

const PRODUCT_NOT_FOUND = 'Product not found';

export function productsRoutes(app: FastifyInstance, _opts: FastifyPluginOptions): void {
  app.get('/', async (_request, reply) => {
    return reply.code(200).send(await getAllProducts());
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
      const product = await getProductById(productId);
      if (!product) return reply.notFound(PRODUCT_NOT_FOUND);

      return reply.code(200).send(product);
    }
  );
  app.post<{
    Body: CreateProductInput;
  }>('/', { schema: { body: productBodySchema } }, async (request, reply) => {
    const product = await createProduct(request.body);
    return reply.code(201).send(product);
  });
  app.put<{
    Params: { productId: string };
    Body: UpdateProductInput;
  }>(
    '/:productId',
    { schema: { body: updateProductSchema, params: productIdParams } },
    async (request, reply) => {
      const { productId } = request.params;
      const updatedProduct = await updateProduct(productId, request.body);
      if (!updatedProduct) return reply.notFound(PRODUCT_NOT_FOUND);

      return reply.code(200).send(updatedProduct);
    }
  );
  app.delete<{
    Params: { productId: string };
  }>('/:productId', { schema: { params: productIdParams } }, async (request, reply) => {
    const { productId } = request.params;
    const removedProduct = await deleteProduct(productId);

    if (!removedProduct) return reply.notFound(PRODUCT_NOT_FOUND);

    return reply.code(204).send();
  });
}
