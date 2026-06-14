#!/usr/bin/env bash
set -euo pipefail

# create_and_deploy.sh
# Usage: ./scripts/create_and_deploy.sh your-username/trader-portal
# This script initializes git (if needed), creates a GitHub repo with `gh`, pushes
# the current tree, and triggers a Vercel deploy with the Vercel CLI (interactive).
# It requires `git`, `gh` (GitHub CLI) and `npx` (Node) / `vercel` to be available.

REPO="$1"
if [ -z "$REPO" ]; then
  echo "Provide the target GitHub repo as the first argument (owner/repo)."
  echo "Example: ./scripts/create_and_deploy.sh your-username/trader-portal"
  exit 1
fi

command -v git >/dev/null 2>&1 || { echo "git is required. Install git and retry."; exit 1; }
command -v gh >/dev/null 2>&1 || { echo "GitHub CLI 'gh' is required. Install from https://cli.github.com/ and run 'gh auth login' then retry."; exit 1; }
command -v npx >/dev/null 2>&1 || { echo "Node.js (npx) is required to run Vercel CLI. Install Node.js and retry."; exit 1; }

echo "== Preparing git repository"
if [ ! -d .git ]; then
  git init
  git add --all
  git commit -m "Initial site scaffold: calculator, guides, brokers" || true
else
  echo "Existing git repository detected. Creating branch 'main' and committing any changes."
  git checkout -B main
  git add --all
  git commit -m "Initial site scaffold: calculator, guides, brokers" || true
fi

echo "== Creating GitHub repository (interactive via gh)"
# `gh repo create` will prompt to confirm or fail if repo exists
gh repo create "$REPO" --public --source=. --remote=origin --push || {
  echo "gh repo create failed or repo already exists. Ensure you have permission or create the repo manually.";
}

echo "== Pushing to GitHub"
git branch -M main
git push -u origin main

echo "== Deploying to Vercel (this will prompt for login if required)"
echo "You can run 'npx vercel' or 'npx vercel --prod' to deploy."
npx vercel --prod || { echo "Vercel deploy failed or was cancelled."; exit 1; }

echo "All done. Your site should be deployed on Vercel. Check the Vercel dashboard for the deployment URL."
