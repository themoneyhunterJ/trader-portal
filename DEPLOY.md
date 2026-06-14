# Deploying to GitHub and Vercel

This file shows minimal commands to push this workspace to GitHub and connect to Vercel. Choose either the GitHub + Vercel automatic approach, or use the Vercel CLI to deploy directly.

Prerequisites
- `git` installed and configured
- (recommended) `gh` GitHub CLI: https://cli.github.com/
- (optional) `vercel` CLI: https://vercel.com/docs/cli

1) Initialize git and make the first commit

```bash
git init
git add .
git commit -m "Initial site scaffold: calculator, guides, brokers"
```

2) Create a GitHub repository and push (using `gh`)

```bash
# creates a public repo and sets origin
gh repo create your-username/trader-portal --public --source=. --remote=origin --push
# if you don't use gh, create a repo on github.com and then:
# git remote add origin https://github.com/your-username/trader-portal.git
# git branch -M main
# git push -u origin main
```

3) Connect the repo to Vercel (UI)
- Go to https://vercel.com, sign in, and choose "Import Project" → select the GitHub repo → set framework as "Other (Static)" or leave default → Deploy.

4) Or deploy directly with the Vercel CLI

```bash
npx vercel login
npx vercel --prod
```

Notes
- Affiliate links are in `data/brokers.js`. Edit those before public deployment if needed.
- The file `vercel.json` configures static deployment; no server runtime is used.
