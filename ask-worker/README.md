# Ask Jamie's guide — Gemini proxy

The homepage "Ask me" pill sends visitor questions here. This Worker adds what the guide knows about Jamie
(`src/knowledge.js`), calls the Gemini API with a key only this Worker holds, and returns a short answer.

- Free: Gemini API free tier + Cloudflare Workers free plan.
- Rate limits: 5 questions/minute per visitor, 12/minute for the whole site (`wrangler.toml`).
- Only answers requests from jamiezihanzhou.com (and localhost for testing).
- If one model's free quota runs out, it tries the next one in `MODELS`.
- Note: on Gemini's free tier, Google may use prompts and answers to improve its products. Don't put anything private in `knowledge.js`.

## Set up (once)
1. Get a key at https://aistudio.google.com → Get API key → Create API key. Don't turn on billing.
2. Cloudflare dashboard → Workers & Pages → Create → Import a repository → this repo.
   Root directory: `ask-worker`. Deploy.
3. The Worker → Settings → Variables and Secrets → Add → type Secret, name `GEMINI_API_KEY`, value = the key.
4. Copy the Worker's URL (`https://ask-jamie.<you>.workers.dev`) into `data-ask-endpoint` on the hero in `homepage.html`.
   The "Ask me" pill only appears once that is set.

## Change what the guide knows
Edit `src/knowledge.js`, push; Cloudflare redeploys.

## Local test
`npm i`, put `GEMINI_API_KEY=...` in `.dev.vars`, `npx wrangler dev`, then open
`homepage.html` from a local server with `data-ask-endpoint="http://localhost:8787"`.
Design preview without any key: `homepage.html?ask=mock`.
