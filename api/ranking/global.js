const rankings = global.rankings || (global.rankings = {});

export default function handler(req, res) {
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const sorted = Object.values(rankings)
    .sort((a, b) => b.totalScore - a.totalScore)
    .slice(0, 100)
    .map((p, i) => ({
      position: i + 1,
      uid: p.uid,
      username: p.username,
      totalScore: p.totalScore,
      lastSeen: p.lastSeen
    }));

  res.json({ success: true, ranking: sorted });
}
