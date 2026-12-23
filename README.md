# Nitin Dave | AI Engineer Portfolio

Live: https://nitindave.space

A static portfolio built with React. No server and no database: the contact form posts directly to
[Web3Forms](https://web3forms.com), which emails the message to the owner.

## Tech stack
- React 19 (Create React App with CRACO), Tailwind CSS, Framer Motion, Lenis (smooth scroll), three.js
- Contact form: Web3Forms (free plan: 250 messages per month)
- Hosting: Cloudflare Pages (static files)

## Project structure
```
frontend/
  public/        static files: hero frames, project videos, posters, sitemap, robots.txt, og-image
  src/
    components/  one file per section of the page
    config.js    hero frame set and frame URLs
```

## Run locally
Requirements: Node 20 and Yarn 1.x.
```bash
cd frontend
yarn install
cp .env.example .env      # Windows: copy .env.example .env
# put your Web3Forms access key in .env
yarn start                # http://localhost:3000
```
To check the production build the way Cloudflare serves it:
```bash
yarn build
npx serve -s build
```

## Contact form setup
1. Create an access key at https://web3forms.com using the email that should receive messages.
2. Locally: set `REACT_APP_WEB3FORMS_KEY` in `frontend/.env`.
3. On Cloudflare Pages: add `REACT_APP_WEB3FORMS_KEY` as an environment variable, then redeploy.

If the key is missing or the request fails, the form shows the owner's email address instead.

## Deploy to Cloudflare Pages
| Setting | Value |
|---|---|
| Root directory | `frontend` |
| Build command | `yarn build` |
| Build output directory | `build` |
| Environment variables | `NODE_VERSION=20`, `REACT_APP_WEB3FORMS_KEY=<your key>` |

Then add `nitindave.space` under Custom domains.

## Contact
nitindave2111@gmail.com
