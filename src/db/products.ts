import cluster from 'node:cluster';
import type { CreateProductInput, Product, UpdateProductInput } from '../types/product.js';
import { ipcProductRequest } from './ipc-client.js';
import * as store from './products-store.js';

export async function clearProducts(): Promise<void> {
  if (cluster.isWorker) {
    await ipcProductRequest<void>({ op: 'clear' });
    return;
  }
  store.clearProducts();
}

export async function getAll(): Promise<Product[]> {
  if (cluster.isWorker) {
    return ipcProductRequest<Product[]>({ op: 'getAll' });
  }
  return store.getAll();
}

export async function getById(id: string): Promise<Product | undefined> {
  if (cluster.isWorker) {
    return ipcProductRequest<Product | undefined>({ op: 'getById', productId: id });
  }
  return store.getById(id);
}

export async function create(data: CreateProductInput): Promise<Product> {
  if (cluster.isWorker) {
    return ipcProductRequest<Product>({ op: 'create', data });
  }
  return store.create(data);
}

export async function update(id: string, data: UpdateProductInput): Promise<Product | undefined> {
  if (cluster.isWorker) {
    return ipcProductRequest<Product | undefined>({ op: 'update', productId: id, data });
  }
  return store.update(id, data);
}

export async function remove(id: string): Promise<boolean> {
  if (cluster.isWorker) {
    return ipcProductRequest<boolean>({ op: 'remove', productId: id });
  }
  return store.remove(id);
}
