# Fawad portfolio

    npm install
    npm run dev      # local preview
    npm run build    # dist/index.html, one file you can host anywhere

Change text and projects in `src/data.js`.

## Backend

The functions in `api/` run on Vercel and store data in Upstash Redis.

1. Vercel project → Storage → create an **Upstash for Redis** database and connect it to this project.
2. Vercel project → Settings → Environment Variables → add `ADMIN_PASSWORD` (a long password).
3. Optional email copies of contact messages: add `RESEND_API_KEY` (from resend.com, signed up with the address that should receive them).
4. Redeploy.

The admin page is at `/#admin`: add or remove projects, read messages, remove leaderboard names.
