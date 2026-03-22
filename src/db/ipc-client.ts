import { randomUUID } from 'node:crypto';
import type { ProductIpcPayload, ProductIpcRequest } from '../cluster/ipc-protocol.js';
import { isProductIpcReply } from '../cluster/ipc-protocol.js';

const IPC_TIMEOUT_MS = 10_000;

export async function ipcProductRequest<T>(payload: ProductIpcPayload): Promise<T> {
  const id = randomUUID();

  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      process.off('message', onMessage);
      reject(new Error('IPC request timed out'));
    }, IPC_TIMEOUT_MS);

    const onMessage = (msg: unknown): void => {
      if (!isProductIpcReply(msg) || msg.replyTo !== id) {
        return;
      }
      clearTimeout(timer);
      process.off('message', onMessage);
      if (msg.ok) {
        resolve(msg.result as T);
        return;
      }
      const errText =
        'error' in msg && typeof (msg as { error: unknown }).error === 'string'
          ? (msg as { error: string }).error
          : 'IPC operation failed';
      reject(new Error(errText));
    };
    process.on('message', onMessage);

    if (typeof process.send !== 'function') {
      clearTimeout(timer);
      process.off('message', onMessage);
      reject(new Error('process.send is not available (not a cluster worker?)'));
      return;
    }

    const message: ProductIpcRequest = { ...payload, id };
    process.send(message);
  });
}
