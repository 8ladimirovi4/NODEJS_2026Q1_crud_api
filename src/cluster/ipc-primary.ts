import type { Worker } from 'node:cluster';
import * as store from '../db/products-store.js';
import { isProductIpcReply, type ProductIpcReply, type ProductIpcRequest } from './ipc-protocol.js';

function isRequest(msg: unknown): msg is ProductIpcRequest {
  return (
    typeof msg === 'object' &&
    msg !== null &&
    'id' in msg &&
    typeof (msg as ProductIpcRequest).id === 'string' &&
    'op' in msg &&
    typeof (msg as ProductIpcRequest).op === 'string'
  );
}

function reply(worker: Worker, payload: ProductIpcReply): void {
  worker.send(payload);
}

export function handleWorkerProductMessage(worker: Worker, msg: unknown): void {
  if (isProductIpcReply(msg)) {
    return;
  }
  if (!isRequest(msg)) {
    return;
  }

  const { id } = msg;

  try {
    switch (msg.op) {
      case 'getAll':
        reply(worker, { replyTo: id, ok: true, result: store.getAll() });
        return;
      case 'getById':
        reply(worker, { replyTo: id, ok: true, result: store.getById(msg.productId) });
        return;
      case 'create':
        reply(worker, { replyTo: id, ok: true, result: store.create(msg.data) });
        return;
      case 'update':
        reply(worker, { replyTo: id, ok: true, result: store.update(msg.productId, msg.data) });
        return;
      case 'remove':
        reply(worker, { replyTo: id, ok: true, result: store.remove(msg.productId) });
        return;
      case 'clear':
        store.clearProducts();
        reply(worker, { replyTo: id, ok: true });
        return;
    }
  } catch (err) {
    reply(worker, {
      replyTo: id,
      ok: false,
      error: err instanceof Error ? err.message : String(err),
    });
  }
}
