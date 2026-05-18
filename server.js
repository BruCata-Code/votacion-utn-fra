const express = require('express');
const { WebSocketServer } = require('ws');
const http = require('http');
const path = require('path');
const os = require('os');

const app = express();
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let words1 = {}, words2 = {}, votes = [];

function getLocalIP() {
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets))
    for (const net of nets[name])
      if (net.family === 'IPv4' && !net.internal) return net.address;
  return 'localhost';
}

function broadcast(data) {
  const msg = JSON.stringify(data);
  wss.clients.forEach(c => { if (c.readyState === 1) c.send(msg); });
}

wss.on('connection', ws => {
  ws.send(JSON.stringify({ type: 'state', words1, words2, total: votes.length, votes }));
});

app.get('/', (req, res) => res.redirect('/form'));
app.get('/form', (req, res) => res.sendFile(path.join(__dirname, 'public', 'form.html')));
app.get('/tv', (req, res) => res.sendFile(path.join(__dirname, 'public', 'tv.html')));
app.get('/admin', (req, res) => res.sendFile(path.join(__dirname, 'public', 'admin.html')));

app.post('/vote', (req, res) => {
  const { a1, a2 } = req.body;
  if (!a1 || !a2 || a1.trim().length < 2 || a2.trim().length < 2)
    return res.status(400).json({ error: 'Respuestas inválidas' });
  const w1 = a1.trim().toLowerCase(), w2 = a2.trim().toLowerCase();
  words1[w1] = (words1[w1] || 0) + 1;
  words2[w2] = (words2[w2] || 0) + 1;
  const vote = { q1: a1.trim(), q2: a2.trim(), ts: new Date().toISOString() };
  votes.push(vote);
  broadcast({ type: 'vote', words1, words2, total: votes.length, last: vote });
  res.json({ ok: true });
});

app.post('/reset', (req, res) => {
  words1 = {}; words2 = {}; votes = [];
  broadcast({ type: 'state', words1, words2, total: 0, votes: [] });
  res.json({ ok: true });
});

app.get('/data', (req, res) => res.json({ words1, words2, votes, total: votes.length }));

const PORT = process.env.PORT || 3000;
server.listen(PORT, '0.0.0.0', () => {
  const ip = getLocalIP();
  console.log('\n╔══════════════════════════════════════════╗');
  console.log('║     SISTEMA VOTACIÓN UTN FRA 2026        ║');
  console.log('╠══════════════════════════════════════════╣');
  console.log(`║  TV:     http://localhost:${PORT}/tv          ║`);
  console.log(`║  Form:   http://${ip}:${PORT}/form        ║`);
  console.log(`║  Admin:  http://localhost:${PORT}/admin       ║`);
  console.log('╚══════════════════════════════════════════╝\n');
});
