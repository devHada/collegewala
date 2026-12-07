# CollegeWalle

A college discovery prototype with campus photo pages, a study abroad directory, student guidance, a university review queue and an administrator dashboard.

## Run locally

1. Copy `.env.example` to `.env.local`, then set `ADMIN_EMAIL`, `ADMIN_PASSWORD` and `GROQ_API_KEY` to your own values.
2. Run `npm run dev` and open the Vite URL shown in the terminal. This starts both Vite and the API together.
3. Admin sign-in uses only the server's `ADMIN_EMAIL` and `ADMIN_PASSWORD`; no demo credentials are built in. `.env.local` is ignored by Git.

## Production

Run `npm run build`, set `NODE_ENV=production`, configure `ADMIN_EMAIL` and `ADMIN_PASSWORD` in the server environment, then use `npm start`. On a deployment platform, set those same variable names in the server environment settings and redeploy. Keep secrets private and serve through HTTPS. The API uses an HttpOnly, same-site admin session cookie. Use a managed database and session store for multiple production servers.

The university directory is fetched through the local API because its public endpoint is HTTP-only. University submissions are stored in `.data/university-requests.json`. College fees and ratings in the bundled sample data are indicative; verify current details with each institution.
