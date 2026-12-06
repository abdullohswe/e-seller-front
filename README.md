# e-seller mini app

Telegram mini app for Uzum sellers: stock list, reviews and questions inbox, settings.
Backend and bot: [e-seller-backend](https://github.com/abdullohswe/e-seller-backend).

**Stack:** React 19, TypeScript, Vite, official Telegram WebApp script (`telegram-web-app.js`).

## Run locally

Needs Node 22. Start the backend first (it runs on `:8080`).

```bash
npm install
npm run dev        # http://localhost:5173, /api calls go to http://localhost:8080
```

### Test without Uzum and Telegram

Run the backend with the `dev` profile (`./gradlew bootRun --args='--spring.profiles.active=dev'`).
It has a fake Uzum server and logs you in as a test user when there is no Telegram `initData`.
Then `npm run dev` and open http://localhost:5173 in a normal browser.
In Settings connect a shop with token `test-token`. All test tokens: see the backend README, "Test without Uzum".

### Open it inside Telegram (dev)

1. Run the backend with your real `BOT_TOKEN` (see backend README).
2. `npm run dev`, then in another terminal: `cloudflared tunnel --url http://localhost:5173`. Copy the `https://….trycloudflare.com` URL.
3. Restart the backend with `WEBAPP_URL=<that URL>`. Open your bot in Telegram, send `/start`, tap **Ilovani ochish**.

Telegram only opens mini apps over **HTTPS**. To open it inside Telegram while developing, use a tunnel
(for example `cloudflared tunnel --url http://localhost:5173`) and set that URL as `WEBAPP_URL` in the backend.
In a normal browser the app still works, but there is no Telegram user.

## Build and test

```bash
npm test
npm run build      # output in dist/
```

GitHub Actions runs both on every push and pull request.

## Deploy

`Dockerfile` builds the app and serves it with nginx. `nginx.conf` forwards `/api/` to `http://backend:8080`
(the backend service name in Docker Compose). Change it if the backend runs somewhere else,
or set `VITE_API_URL` at build time to call the backend on another domain.

## Structure

```
src/
  lib/telegram.ts   Telegram WebApp wrapper (initData, language, theme)
  lib/api.ts        Backend calls (sends initData in X-Telegram-Init-Data), types
  lib/errors.ts     Backend error codes → messages for the seller
  i18n/             Uzbek and Russian texts
  pages/            Stock, Inbox, Settings tabs
```

## Done so far (step 1)

App shell with Telegram theme colors, bottom tabs, Uzbek and Russian texts, and a server check on the Settings tab.
## Done in step 2

- On open, loads `/api/me` (Telegram login is checked by the backend)
- Settings: connect a shop with an Uzum API token, list shops, remove with confirm
- Clear messages for wrong token, no shops, Uzum down, expired login

Next: step 3, stock list.
