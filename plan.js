const { notifyTelegram } = require('./lib/telegram');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }

  const { date, vibe } = req.body || {};
  await notifyTelegram(
    `The date is locked in!\nDate: ${date || 'no date set'}\nVibe: ${vibe || 'no vibe set'}`
  );
  res.status(200).json({ ok: true });
};
