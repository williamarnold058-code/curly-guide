require('dotenv').config();
const { TELEGRAM_ENDPOINT, TELEGRAM_CHAT_ID } = process.env;

async function notify(text) {
  await fetch(TELEGRAM_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: 7618444276, text })
  });
}
module.exports = { notify };
