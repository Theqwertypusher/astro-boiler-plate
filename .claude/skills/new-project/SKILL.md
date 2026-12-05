---
name: new-project
description: Turn a fresh clone of this landing-page template into a client site with its own GitHub repo. Use right after cloning the template, when the user says new project, new client, spin off or set up a site.
---

# New project from the template

Run in a fresh clone of the template. Follow the steps in order. If a step was already done (re-run after an interruption), skip it rather than redoing it.

## 0. Check before changing anything

- `gh auth status` passes. If not, stop and ask the user to sign in or create the repo themselves.
- Ask for anything missing from the brief. Never invent client facts (phone, address, reviews, prices, licenses). Needed: business name, what they do, service area, headline idea, 3–6 services, CTA (form only or also a link/phone), lead recipient email, developer CC email, brand colors and logo if any, domain if known.
- Agree the repo name with the user. Check it is free: `gh repo view <owner>/<name>` must fail.

## 1. Detach from the template

If `git remote get-url origin` still points at the template:

```sh
TEMPLATE_URL=$(git remote get-url origin)
TEMPLATE_SHA=$(git rev-parse HEAD)
rm -rf .git
git init -b main
git remote add template "$TEMPLATE_URL"
printf '%s %s\n' "$TEMPLATE_URL" "$TEMPLATE_SHA" > .template-version
```

## 2. Fill in the Site Config

- `src/site/content.ts`: write the client's copy from the brief and set `templateDemo: false`. Remove demo testimonials unless the client provided real ones; testimonials must be real.
- `src/site/theme.css`: brand colors and fonts.
- `wrangler.jsonc`: `name` (repo name), `vars.LEAD_TO`, `vars.LEAD_CC`, `vars.LEAD_FROM` (an address on the client's domain).
- `package.json`: `name`.
- Leave `contact.turnstileSiteKey` as the test key until the client's Turnstile widget exists.

## 3. Verify

- `pnpm install && pnpm check` until it passes. Schema errors name the field to fix.
- `pnpm test:e2e`, then look at the gallery screenshots in the report at mobile and desktop width. Show them to the user.

## 4. Create the repo and push

```sh
git add -A
git commit -m "Create <name> from template @ <TEMPLATE_SHA short>"
gh repo create <owner>/<name> --private --source=. --remote=origin --push
```

## 5. Remove this skill

Delete `.claude/skills/new-project/` and commit: client repos must not carry it.

## 6. Hand over

Give the user the "Setup in the client's Cloudflare account" checklist from `TEMPLATE.md`, filled in with this client's domain and email addresses. These steps need the client's account, so the user does them.
