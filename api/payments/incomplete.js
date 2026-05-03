import axios from 'axios';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { payment } = req.body;
  if (!payment) return res.status(400).json({ error: 'payment obrigatório' });

  console.log(`⚠️ Pagamento incompleto: ${payment.identifier}`);

  try {
    if (payment.status.developer_approved && !payment.status.developer_completed && payment.transaction?.txid) {
      await axios.post(
        `https://api.minepi.com/v2/payments/${payment.identifier}/complete`,
        { txid: payment.transaction.txid },
        { headers: { Authorization: `Key ${process.env.PI_API_KEY}` } }
      );
      return res.json({ success: true, action: 'completed' });
    }

    await axios.post(
      `https://api.minepi.com/v2/payments/${payment.identifier}/cancel`,
      {},
      { headers: { Authorization: `Key ${process.env.PI_API_KEY}` } }
    );
    res.json({ success: true, action: 'cancelled' });
  } catch (err) {
    console.error('❌ Erro pagamento incompleto:', err.response?.data || err.message);
    res.status(500).json({ error: 'Erro ao tratar pagamento incompleto' });
  }
}
