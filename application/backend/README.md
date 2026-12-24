# Kizuki web accounts

From the repository root, run `npm run web` to start the web app and its account API together. Open the URL Vite prints and select **新規登録** or **ログイン**. The account pages also support English.

The API binds to `127.0.0.1:3001`. Vite proxies `/api/auth/` so the browser uses the same origin as the web app. Set `PORT` on the combined command to change the API port. For a local production build preview, run `npm run build --workspace=@kizuki/frontend` followed by `npm run preview`.

## Account data

The default SQLite file is `application/backend/data/kizuki.sqlite`. The data directory is ignored by Git. Set `KIZUKI_DB_PATH` to an absolute path outside the web root to change it. Node 22 may print an experimental SQLite warning.

The service stores names, normalized email addresses, salted password hashes and session records. The browser receives a seven-day HTTP-only session cookie. Logging out revokes that session. The dashboard and editor still use the existing sample journal content. Email verification and password recovery are not configured.

## API

Send POST requests as JSON. Successful responses contain `user`, either an object with `id`, `name` and `email` or `null` for a signed-out browser. Errors contain an `error` code.

| Method | Path | Input |
| --- | --- | --- |
| POST | `/api/auth/signup` | `name` (1–40 characters), `email`, `password` (15–128 characters) |
| POST | `/api/auth/login` | `email`, `password` |
| GET | `/api/auth/session` | Session cookie |
| POST | `/api/auth/logout` | Empty JSON object and session cookie |

For a deployment, serve the frontend and API under one HTTPS origin. Keep the API on loopback. The reverse proxy must preserve the original Host, set X-Forwarded-Proto to https, and supply the connected client address as the final X-Forwarded-For value.

Run `npm test --workspace=@kizuki/backend` to exercise authentication using temporary databases.
