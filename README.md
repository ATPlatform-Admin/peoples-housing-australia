# People’s Housing Australia

A GitHub Pages demo for the proposed community-funded home loan initiative. The calculator uses illustrative figures. The form preview runs in the visitor’s browser and sends and stores no responses.

## Run locally

Use Node.js 24.

```sh
npm ci
npm run dev
```

Run `npm run build` to type-check the project and build the static site in `dist/`.

## Publish the demo

In GitHub, choose **Settings → Pages → Build and deployment → Source → GitHub Actions**. The Pages workflow deploys on pushes to `main` and can also be run manually from the Actions tab.

## Connect Cloudflare for live registrations

Connect this repository to Cloudflare Workers Builds when the backend is ready. The live version will need a Worker endpoint for submissions, a D1 database, Turnstile, and an admin page and API protected with Cloudflare Access. Keep live responses and deployment credentials out of the repository.
