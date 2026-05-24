import http from 'node:http';

const products = [
  { id: 1, name: 'Mechanical Keyboard', category: 'accessories', price: 120 },
  { id: 2, name: 'USB-C Hub', category: 'accessories', price: 45 },
  { id: 3, name: 'Laptop Stand', category: 'workspace', price: 70 },
];

function sendJson(response, statusCode, body) {
  response.writeHead(statusCode, {
    connection: 'close',
    'content-type': 'application/json',
  });
  response.end(JSON.stringify(body));
}

export async function startApiServer() {
  const sockets = new Set();
  const server = http.createServer((request, response) => {
    const url = new URL(request.url, 'http://localhost');

    if (request.method === 'GET' && url.pathname === '/products') {
      sendJson(response, 200, products);
      return;
    }

    if (request.method === 'GET' && url.pathname.startsWith('/products/')) {
      const id = Number(url.pathname.split('/').at(-1));
      const product = products.find((item) => item.id === id);
      sendJson(response, product ? 200 : 404, product ?? { message: 'Not found' });
      return;
    }

    if (request.method === 'POST' && url.pathname === '/orders') {
      let rawBody = '';
      request.on('data', (chunk) => {
        rawBody += chunk;
      });
      request.on('end', () => {
        const order = JSON.parse(rawBody || '{}');
        sendJson(response, 201, {
          id: 101,
          status: 'created',
          total: order.total,
          items: order.items,
        });
      });
      return;
    }

    sendJson(response, 404, { message: 'Route not found' });
  });

  server.on('connection', (socket) => {
    sockets.add(socket);
    socket.on('close', () => sockets.delete(socket));
  });

  await new Promise((resolve) => server.listen(0, resolve));

  const { port } = server.address();

  return {
    baseURL: `http://127.0.0.1:${port}`,
    close: () =>
      new Promise((resolve, reject) => {
        for (const socket of sockets) {
          socket.destroy();
        }

        server.close((error) => {
          if (error) {
            reject(error);
            return;
          }

          resolve();
        });
      }),
  };
}
