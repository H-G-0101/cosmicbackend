import axios from 'axios';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { paymentId } = req.body;
  if (!paymentId) return res.status(400).json({ error: 'paymentId obrigatório' });

  try {
    const response = await axios.post(
      `https://api.minepi.com/v2/payments/${paymentId}/approve`,
      {},
      { headers: { Authorization: `Key ${process.env.PI_API_KEY}` } }
    );

    console.log(`✅ Pagamento aprovado: ${paymentId}`);
    res.json({ success: true, payment: response.data });
  } catch (err) {
    console.error('❌ Erro ao aprovar:', err.response?.data || err.message);
    res.status(500).json({ error: 'Erro ao aprovar pagamento' });
  }
}
