# Deploying on Vercel

```
index.html        -> the page itself
/api/yes.js       -> serverless function for the Yes click
/api/plan.js      -> serverless function for date submissions
/lib/telegram.js  -> shared Telegram helper
package.json
```

Vercel serves `index.html` as static content and automatically turns files inside `/api` into endpoints. That means the frontend and the Telegram bot live in one project.

## 1. Create the Telegram bot
1. Open Telegram and message `@BotFather`.
2. Send `/newbot` and follow the prompts.
3. Copy the bot token.
4. Send your bot a message.
5. Visit `https://api.telegram.org/bot<YOUR_TOKEN>/getUpdates` and copy the numeric `chat.id` from the response.

## 2. Set environment variables
Add these in Vercel project settings:

- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`

## 3. Deploy
1. Push this folder to GitHub.
2. Import the repo into Vercel.
3. Deploy.

## 4. Enable backend calls
Open `index.html` and make sure this is set:

```js
backend: {
  enabled: true,
  baseUrl: ""
}
```

## What gets sent to Telegram
- A message when she taps Yes.
- A message when she locks in a date.

## Note
There is no database here. Telegram is the history log. If you want later, we can add Firestore or Supabase for a real dashboard.
