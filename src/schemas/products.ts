export const productIdParams = {
  type: 'object',
  properties: {
    productId: { type: 'string', format: 'uuid' },
  },
  required: ['productId'],
} as const;

export const productBodySchema = {
  type: 'object',
  properties: {
    name: { type: 'string' },
    description: { type: 'string' },
    price: { type: 'number', minimum: 0.01 },
    category: { type: 'string' },
    inStock: { type: 'boolean' },
  },
  required: ['name', 'description', 'price', 'category', 'inStock'],
  additionalProperties: false,
} as const;

/** Partial update: same field rules as create, but no required keys (KISS + single source of truth). */
export const updateProductSchema = {
  ...productBodySchema,
  required: [],
} as const;
