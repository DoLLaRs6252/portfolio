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
| `SITE_URL` | Public origin of the site, e.g. `https://your-domain.example` (no trailing slash) |

`SITE_URL` is passed into the image build as `NEXT_PUBLIC_SITE_URL`, which sets the absolute URLs in `og:url`, `og:image`, the canonical link, `robots.txt`, and `sitemap.xml`. Next.js inlines `NEXT_PUBLIC_*` at build time, so changing it later in the container environment does not update those URLs. The deploy fails early if `SITE_URL` is missing; local builds without it fall back to `http://localhost:3000`.

The server keeps `.env.production` in `DEPLOY_PATH`. The sync excludes `.env*`, and Compose loads that file at container start when it exists (`env_file` with `required: false`). It is not the source of the baked `NEXT_PUBLIC_SITE_URL` unless you rebuild on the server without `SITE_URL` set.

The workflow runs lint and tests on the runner, rsyncs the source (not `node_modules` or `.next`), then on the server runs `docker compose up -d --build --remove-orphans`. The container is named `portfolio` and listens on port 3000. Before the first Docker deploy, stop and disable the old `portfolio` systemd unit so it releases that port.

Server prerequisites: Docker Engine, Docker Compose v2.24 or newer (for `env_file.required`), and the `deploy` user in the `docker` group.
