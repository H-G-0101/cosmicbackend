import axios from 'axios';

export default async function handler(req, res) {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { accessToken } = req.body;
  if (!accessToken) return res.status(400).json({ error: 'accessToken obrigatório' });

  try {
    const response = await axios.get('https://api.minepi.com/v2/me', {
      headers: { Authorization: `Bearer ${accessToken}` }
    });

    const user = response.data;
    console.log(`✅ Login verificado: ${user.username}`);

    res.json({ success: true, uid: user.uid, username: user.username });
  } catch (err) {
    console.error('❌ Erro ao verificar token:', err.response?.data || err.message);
    res.status(401).json({ error: 'Token inválido ou expirado' });
  }
}
