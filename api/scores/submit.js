// Ranking em memória (Vercel reinicia entre chamadas)
// Para persistência real: usar Vercel KV ou PlanetScale (gratuitos)
// Por ora funciona para Testnet

const rankings = global.rankings || (global.rankings = {});

export default function handler(req, res) {
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { uid, username, levelNum, score, totalScore } = req.body;
  if (!uid || !score) return res.status(400).json({ error: 'uid e score obrigatórios' });

  if (!rankings[uid]) {
    rankings[uid] = { uid, username, totalScore: 0, bestScores: {}, lastSeen: null };
  }

  const player = rankings[uid];
  player.username  = username;
  player.lastSeen  = new Date().toISOString();
  player.totalScore = totalScore || (player.totalScore + score);

  if (!player.bestScores[levelNum] || score > player.bestScores[levelNum]) {
    player.bestScores[levelNum] = score;
  }

  console.log(`🏆 Score: ${username} | Fase ${levelNum} | ${score} pts`);
  res.json({ success: true });
}
