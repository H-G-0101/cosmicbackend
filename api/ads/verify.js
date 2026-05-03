export default function handler(req, res) {
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { adId } = req.body;
  if (!adId) return res.status(400).json({ error: 'adId obrigatório' });

  // Testnet: aprovação automática
  console.log(`📺 Ad verificado (Testnet): ${adId}`);
  res.json({ rewarded: true, adId });
}
