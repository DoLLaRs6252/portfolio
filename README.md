This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Release

Push a `v*` tag to deploy to the VPS. The same workflow can also be run manually from the Actions tab.

```bash
git tag v1.0.0 && git push origin v1.0.0
```

Add these four repository secrets (Settings → Secrets and variables → Actions):

| Secret | Value |
| --- | --- |
| `DEPLOY_SSH_KEY` | SSH private key authorized on the server |
| `DEPLOY_HOST` | `43.229.148.184` |
| `DEPLOY_USER` | `deploy` |
| `DEPLOY_PATH` | `/opt/apps/portfolio` |

And this repository variable (Variables tab, not Secrets):

| Variable | Value |
| --- | --- |
| `SITE_URL` | Public origin baked into the image. Optional. When unset, the workflow uses `http://43.229.148.184:3000`, which is `NEXT_PUBLIC_SITE_URL` in the server's `.env.production` today. Set this when the site moves to a domain (no trailing slash). |

`SITE_URL` is passed to `docker build` on the GitHub runner as `NEXT_PUBLIC_SITE_URL`. Next.js inlines `NEXT_PUBLIC_*` at build time, so the copy in `.env.production` does not change canonical, Open Graph, `robots.txt`, or sitemap URLs after the image is built. Local builds without the variable fall back to `http://localhost:3000`.

The runner ships `portfolio:<commit>` and `portfolio:latest` with `docker save | gzip` over SSH. The server only loads that image and runs `docker compose up -d --no-build --force-recreate --remove-orphans`. It does not build. Compose still loads `.env.production` at container start when that file exists. The sync copies `docker-compose.yml` only and does not delete the env file.

Before the first Docker deploy, stop and disable the old `portfolio` systemd unit so it releases port 3000. The container is named `portfolio`.

Server prerequisites: Docker Engine, Docker Compose v2.24 or newer (for `env_file.required`), and the `deploy` user in the `docker` group. The workflow does not use `sudo`.
