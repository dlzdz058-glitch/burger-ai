# BURGER AI — Vercel project

## Deploy
1. Import this project into a GitHub repository, then import that repository in Vercel.
2. In Vercel → Project → Settings → Environment Variables, add `OPENROUTER_API_KEY` with your private OpenRouter key.
3. Redeploy the project.

Optional model overrides: `BURGER_MODEL`, `GEMINI_MODEL`, `DEEPSEEK_MODEL`.

Never put the API key in `public/`, source control, or client-side code. Public deployments should add rate limiting and usage limits before sharing widely; requests are billed to the owner's OpenRouter account.
