function handleRequest(req, res) {
  const [pathname] = req.url.split('?');

  if (req.method === 'GET' && pathname === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('KT3 App');
  }

  if (req.method === 'GET' && pathname === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify({ status: 'ok' }));
  }

  res.writeHead(404);
  res.end('Not Found');
}

module.exports = handleRequest;
