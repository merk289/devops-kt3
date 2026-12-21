const handleRequest = require('../src/app');

function get(url) {
  const res = { writeHead: jest.fn(), end: jest.fn() };
  handleRequest({ method: 'GET', url }, res);
  return res;
}

test('GET / returns the application name', () => {
  const res = get('/');
  expect(res.writeHead).toHaveBeenCalledWith(200, {
    'Content-Type': 'text/plain; charset=utf-8',
  });
  expect(res.end).toHaveBeenCalledWith('KT3 Broken');
});

test('GET /health returns the status as JSON', () => {
  const res = get('/health');
  expect(res.writeHead).toHaveBeenCalledWith(200, {
    'Content-Type': 'application/json; charset=utf-8',
  });
  expect(JSON.parse(res.end.mock.calls[0][0])).toEqual({ status: 'ok' });
});
