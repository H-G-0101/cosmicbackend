import axios from 'axios';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { paymentId, txid } = req.body;
  if (!paymentId || !txid) return res.status(400).json({ error: 'paymentId e txid obrigatórios' });

  try {
    const response = await axios.post(
      `https://api.minepi.com/v2/payments/${paymentId}/complete`,
      { txid },
      { headers: { Authorization: `Key ${process.env.PI_API_KEY}` } }
    );

    console.log(`✅ Pagamento completo: ${paymentId} | txid: ${txid}`);
    res.json({ success: true, payment: response.data });
  } catch (err) {
    console.error('❌ Erro ao completar:', err.response?.data || err.message);
    res.status(500).json({ error: 'Erro ao completar pagamento' });
  }
}
