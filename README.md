# Jenwille John V. Robias — Portfolio

Personal portfolio site for Jenwille John V. Robias, a freelance web developer and virtual assistant based in Pasig City, PH.

**Live site:** https://robias-porfolio.vercel.app

## Featured work

- **[Sidequest](https://github.com/robszzs/sidequest)**: a personal game diary web app (HTML, CSS, JavaScript, Vercel)
- **[BalikGamit](https://github.com/robszzs/BalikGamit)**: RTU's lost and found platform (https://balikgamit.site/), built as a team project
- **Data entry & tracking**: Google Sheets work samples

## Development

Use Node 22.12+ and run `npm ci`, then `npm run dev`. Run `npm run build` to type-check and generate the static site in dist/. Deploy with the Vite preset. Edit content in index.html, interactions in main.ts and layout in style.css.

## Desk Buddy
Set GROQ_API_KEY as a server-side environment variable in Vercel for the intended deployment environment, then redeploy. Never prefix it with VITE_. GROQ_MODEL optionally selects another compatible GPT-OSS model. Use vercel dev for local function testing. Static previews and npm run dev use FAQ fallback.
Typed messages include at most two recent typed exchanges. Quick replies run locally. The endpoint limits requests per client per warm instance. For a site-wide quota configure Vercel Firewall rate limits on /api/chat.
