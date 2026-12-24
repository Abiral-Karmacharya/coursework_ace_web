# ACE Pvt. Ltd. website

Website for **ACE Pvt. Ltd.**, a fictional Kathmandu software company created
for academic coursework. Visitors can read about ACE, create an account, choose
a simulated subscription and download placeholder files.

Built with Next.js (App Router), TypeScript, Tailwind CSS and SQLite through
`better-sqlite3`.

## Pages

| Route            | What it does                                                          |
| ---------------- | --------------------------------------------------------------------- |
| `/`              | Introduces ACE and its tools                                          |
| `/signup`        | Create an account                                                     |
| `/login`         | Log in                                                                |
| `/subscriptions` | Shows the plans. Logged-in users can choose, switch or cancel one     |
| `/about_us`      | Company story and departments                                         |
| `/downloads`     | Visible to everyone. Downloading needs a login and an active subscription |

Logging out is a server action. Files are served by `/api/downloads/[id]`,
which checks the session and subscription on every request.

Payment is simulated: there are no card fields and nothing is charged.

## Run locally

Requires Node.js 24, the version used for deployment.

```bash
npm ci
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

The database is created in `data/` the first time a page needs it. Delete that
folder to start again with an empty one.

## Settings

`.env` holds website settings only. It contains no secrets, so it is committed
and shipped with the app. Never add passwords or tokens to it.

| Setting         | Default                 | Purpose                                              |
| --------------- | ----------------------- | ---------------------------------------------------- |
| `PORT`          | `3000`                  | Port the server listens on. The image expects 3000 |
| `APP_ORIGIN`    | `http://localhost:8080` | Public address. `https://` makes login cookies Secure |
| `DATABASE_PATH` | `./data/ace.db`         | SQLite file, relative to the app folder              |

`npm run dev` and `npm start` use port 3000 unless you pass `-- -p PORT`.

## Project layout

```
src/
  app/                     Pages, server actions and the download API route
  components/              Header, footer, logo, icons, form and UI helpers
  data/site.ts             Company, product, plan and download content
  lib/                     Database, passwords, sessions, subscriptions, downloads
download-files/            Placeholder files (not public)
.env                       Website settings
Dockerfile                 Builds the website image
.github/workflows/publish.yml  Publishes the image on every push to main
```

Edit text and prices in `src/data/site.ts`. Plans and downloads are copied into
the database when the app starts using it, so changes also reach a database
that already has accounts. For a new download, add its file to `download-files/`.

## Database

The tables are created automatically.

| Table           | Contents                                                       |
| --------------- | -------------------------------------------------------------- |
| `users`         | Name, email and scrypt password hash                           |
| `sessions`      | SHA-256 hash of each session token, with its expiry            |
| `plans`         | Subscription plans, filled from `src/data/site.ts`             |
| `subscriptions` | Current and past subscriptions, at most one active per user    |
| `downloads`     | Downloadable files, filled from `src/data/site.ts`             |

## Login security

- Passwords are hashed with scrypt from `node:crypto`, each with its own salt.
- Session tokens are random and last 7 days. Only their hash is stored.
- Cookies are HttpOnly and SameSite=Lax, and Secure when `APP_ORIGIN` is https.
- Input is validated on the server and every query is parameterised.
- There is no limit on login attempts, so do not use this as a real service.

## Deployment

Every push to `main` runs `.github/workflows/publish.yml` on GitHub Actions. It
lints the code, builds the image from `Dockerfile`, checks that the site responds
and publishes the image to `ghcr.io/abiral-karmacharya/ace_web`, tagged `latest`
and with the commit hash. It needs no secrets to be set up.

Run it on a server, with `APP_ORIGIN` set to the address people will open:

```bash
docker pull ghcr.io/abiral-karmacharya/ace_web:latest
docker run -d --name ace-website --restart unless-stopped \
  -p 8080:3000 -e APP_ORIGIN=http://YOUR_SERVER:8080 \
  -v ace-website-data:/app/data \
  ghcr.io/abiral-karmacharya/ace_web:latest
```

To update, pull again, run `docker rm -f ace-website` and repeat the `docker run`.

If the package is private, first run `docker login ghcr.io` with a personal
access token that has the `read:packages` scope.

Accounts and subscriptions are kept in the Docker volume `ace-website-data`,
which survives updates. To delete them for good, remove the container and then
the volume:

```bash
docker rm -f ace-website
docker volume rm ace-website-data
```

To see the site's logs, run `docker logs -f ace-website`.
