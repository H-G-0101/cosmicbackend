export default function handler(req, res) {
  res.json({
    status: 'ok',
    app: 'Cosmic Crush Backend',
    network: 'Pi Testnet',
    time: new Date().toISOString()
  });
}
