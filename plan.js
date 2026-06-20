const { notifyTelegram } = require('../lib/telegram');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }
  // Vercel parses a JSON request body into req.body automatically
  const { date, vibe } = req.body || {};
  await notifyTelegram(
    `💖 <b>The date is locked in!</b>\n📅 ${date || 'no date set'}\n🍽️ ${vibe || 'no vibe set'}`
  );
  res.status(200).json({ ok: true });
};
