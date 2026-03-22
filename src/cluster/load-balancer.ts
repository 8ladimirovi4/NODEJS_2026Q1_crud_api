import cluster from 'node:cluster';
import http from 'node:http';

const LOOPBACK = '127.0.0.1';

function resolveBindHost(listenHost: string): string {
  return listenHost === 'localhost' ? '127.0.0.1' : listenHost;
}

export async function startLoadBalancer(
  listenPort: number,
  listenHost: string,
  backendPorts: readonly number[]
): Promise<http.Server> {
  if (backendPorts.length === 0) {
    throw new Error('Load balancer requires at least one backend port');
  }

  let rr = 0;

  const server = http.createServer((clientReq, clientRes) => {
    const backendPort = backendPorts[rr % backendPorts.length];
    rr += 1;
    if (backendPort === undefined) {
      clientRes.statusCode = 500;
      clientRes.end();
      return;
    }

    const headers: http.OutgoingHttpHeaders = { ...clientReq.headers };
    delete headers.host;
    headers.host = `${LOOPBACK}:${backendPort}`;

    const proxyReq = http.request(
      {
        hostname: LOOPBACK,
        port: backendPort,
        path: clientReq.url ?? '/',
        method: clientReq.method,
        headers,
      },
      (proxyRes) => {
        clientRes.writeHead(proxyRes.statusCode ?? 502, proxyRes.headers);
        proxyRes.pipe(clientRes);
      }
    );

    proxyReq.on('error', (err) => {
      console.error('[load-balancer] upstream error', err);
      if (!clientRes.headersSent) {
        clientRes.writeHead(502, { 'Content-Type': 'text/plain; charset=utf-8' });
      }
      clientRes.end('Bad Gateway');
    });

    clientReq.on('aborted', () => {
      proxyReq.destroy();
    });

    clientReq.pipe(proxyReq);
  });

  const bindHost = resolveBindHost(listenHost);

  await new Promise<void>((resolve, reject) => {
    server.once('error', reject);
    server.listen(listenPort, bindHost, () => {
      server.off('error', reject);
      console.log(
        `[primary ${process.pid}] Load balancer ${bindHost}:${listenPort} (HOST=${listenHost}) -> round-robin [${backendPorts.join(', ')}]`
      );
      resolve();
    });
  });

  const shutdown = (): void => {
    server.close(() => {
      for (const w of Object.values(cluster.workers ?? {})) {
        w?.process.kill('SIGTERM');
      }
      process.exit(0);
    });
  };

  for (const sig of ['SIGINT', 'SIGTERM'] as const) {
    process.on(sig, shutdown);
  }

  return server;
}
