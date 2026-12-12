// Minimal HTTP responder so Abasthan's Web Service health check sees this
// app as alive. The monitor agent itself listens on no port, which got the
// app judged crashed. This server only answers 200 OK.
//
// It also pings the peer container (Render) every 10 minutes. The peer
// pings this app back on the same cadence, so neither free-tier service
// reaches its idle-sleep window (Abasthan: 90 min, Render: 15 min).
const http = require('http');
const port = process.env.PORT || 3000;
const peerUrl =
  process.env.PEER_URL || 'https://render-pinger-kgcz.onrender.com';

http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('ok\n');
}).listen(port, '0.0.0.0', () => {
  console.log(`healthcheck listening on 0.0.0.0:${port}`);
});

async function pingPeer() {
  const started = Date.now();
  try {
    const res = await fetch(peerUrl, {
      headers: {
        'user-agent':
          'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36',
      },
      signal: AbortSignal.timeout(60000),
    });
    console.log(`peer ping status=${res.status} ms=${Date.now() - started}`);
  } catch (err) {
    console.log(`peer ping failed: ${err && err.message ? err.message : err}`);
  }
}

pingPeer();
setInterval(pingPeer, 10 * 60 * 1000);
