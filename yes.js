const { notifyTelegram } = require('../lib/telegram');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }
  await notifyTelegram('🎉 <b>She said YES!</b>\nGo check on her, right now.');
  res.status(200).json({ ok: true });
};
