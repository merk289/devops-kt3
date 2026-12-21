const http = require('node:http');
const handleRequest = require('./app');

const port = Number(process.env.PORT || 3000);
http.createServer(handleRequest).listen(port, () => {
  console.log(`Listening on port ${port}`);
});
