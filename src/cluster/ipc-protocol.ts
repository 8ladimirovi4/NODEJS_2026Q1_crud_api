import type { CreateProductInput, UpdateProductInput } from '../types/product.js';

export type ProductIpcPayload =
  | { op: 'getAll' }
  | { op: 'getById'; productId: string }
  | { op: 'create'; data: CreateProductInput }
  | { op: 'update'; productId: string; data: UpdateProductInput }
  | { op: 'remove'; productId: string }
  | { op: 'clear' };

export type ProductIpcRequest = ProductIpcPayload & { id: string };

export type ProductIpcReply =
  | { replyTo: string; ok: true; result?: unknown }
  | { replyTo: string; ok: false; error: string };

export function isProductIpcReply(msg: unknown): msg is ProductIpcReply {
  return (
    typeof msg === 'object' &&
    msg !== null &&
    'replyTo' in msg &&
    typeof (msg as ProductIpcReply).replyTo === 'string' &&
    'ok' in msg &&
    typeof (msg as ProductIpcReply).ok === 'boolean'
  );
}
