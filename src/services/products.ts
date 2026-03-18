import { create, getAll, getById, remove, update } from '../db/products.js';
import type { CreateProductInput, Product, UpdateProductInput } from '../types/product.js';

//add async for start:multi for all methods
export function getAllProducts(): Product[] {
  return getAll();
}

export function getProductById(productId: string): Product | undefined {
  return getById(productId);
}

export function createProduct(data: CreateProductInput): Product {
  return create(data);
}

export function updateProduct(productId: string, data: UpdateProductInput): Product | undefined {
  return update(productId, data);
}

export function deleteProduct(productId: string): boolean {
  return remove(productId);
}
