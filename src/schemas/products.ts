export const productIdParams = {
  type: 'object',
  properties: {
    productId: { type: 'string', format: 'uuid' },
  },
  required: ['productId'],
} as const;

export const productBodySchema = {
  type: 'object' as const,
  properties: {
    name: { type: 'string' as const },
    description: { type: 'string' as const },
    price: { type: 'number' as const, minimum: 0.01 },
    category: { type: 'string' as const },
    inStock: { type: 'boolean' as const },
  },
  required: ['name', 'description', 'price', 'category', 'inStock'] as const,
  additionalProperties: false as const,
};
