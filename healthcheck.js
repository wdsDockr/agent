// Minimal HTTP responder so Abasthan's Web Service health check sees this
// app as alive. The monitor agent itself listens on no port, which got the
// app judged crashed. This server only answers 200 OK.
const http = require('http');
const port = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('ok\n');
}).listen(port, '0.0.0.0', () => {
  console.log(`healthcheck listening on 0.0.0.0:${port}`);
});
