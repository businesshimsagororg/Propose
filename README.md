# Deploying it all on Vercel, as one project

```
index.html      ← the page itself
/api/yes.js      ← serverless function, runs when she taps Yes
/api/plan.js     ← serverless function, runs when she locks in a date
/lib/telegram.js ← shared helper, not a route
package.json
```

Vercel auto-detects the `/api` folder and turns each file in it into its own endpoint, and serves everything else (like `index.html`) as static. So this whole folder is one deployable project — no separate backend host needed.

## 1. Create a Telegram bot (2 minutes, free)
1. Open Telegram, search **@BotFather**, send `/newbot`, follow the prompts.
2. Copy the token it gives you.
3. Send your new bot any message.
4. Visit `https://api.telegram.org/bot<YOUR_TOKEN>/getUpdates`, find `"chat":{"id":...}` → that number is your chat id.

## 2. Deploy
1. Push this whole folder to a GitHub repo.
2. On Vercel: **New Project** → import the repo.
3. In Vercel's project settings → **Environment Variables**, add:
   - `TELEGRAM_BOT_TOKEN`
   - `TELEGRAM_CHAT_ID`
4. Deploy.

## 3. Wire up the page
Open `index.html`, find `CONFIG.backend` near the top of the `<script>`, and set:

```js
backend: {
  enabled: true,
  baseUrl: ""   // leave blank — same project, same domain, relative /api calls just work
}
```

Push that change, redeploy, done. Every Yes and every locked-in date pings your Telegram.

## A note on "history"
There's no database here — serverless functions don't keep files between requests, so there's nothing to query later for a list of responses. Your Telegram chat with the bot *is* the log: every Yes and every date plan lands there with a timestamp, permanently, for free.

If you ever want a real queryable history (e.g. a little dashboard), the natural move is Firebase Firestore — same pattern you're already using for PureOrigins. Happy to wire that in if you want it; didn't add it here to keep this as simple as what you asked for.
"# Propose" 
