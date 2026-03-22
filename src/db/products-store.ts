import { randomUUID } from 'node:crypto';
import type { CreateProductInput, Product, UpdateProductInput } from '../types/product.js';

const products = new Map<string, Product>();

export function clearProducts(): void {
  products.clear();
}

export function getAll(): Product[] {
  return Array.from(products.values());
}

export function getById(id: string): Product | undefined {
  return products.get(id);
}

export function create(data: CreateProductInput): Product {
  const product: Product = {
    id: randomUUID(),
    name: data.name,
    description: data.description,
    price: data.price,
    category: data.category,
    inStock: data.inStock,
  };
  products.set(product.id, product);
  return product;
}

export function update(id: string, data: UpdateProductInput): Product | undefined {
  const existing = products.get(id);
  if (!existing) return undefined;

  const updated: Product = {
    ...existing,
    ...data,
    id,
  };
  products.set(id, updated);
  return updated;
}

export function remove(id: string): boolean {
  return products.delete(id);
}
