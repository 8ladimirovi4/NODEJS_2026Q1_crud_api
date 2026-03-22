import { create, getAll, getById, remove, update } from '../db/products.js';
import type { CreateProductInput, Product, UpdateProductInput } from '../types/product.js';

export async function getAllProducts(): Promise<Product[]> {
  return getAll();
}

export async function getProductById(productId: string): Promise<Product | undefined> {
  return getById(productId);
}

export async function createProduct(data: CreateProductInput): Promise<Product> {
  return create(data);
}

export async function updateProduct(
  productId: string,
  data: UpdateProductInput
): Promise<Product | undefined> {
  return update(productId, data);
}

export async function deleteProduct(productId: string): Promise<boolean> {
  return remove(productId);
}
