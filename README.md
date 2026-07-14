# cv-api

Hono API for the CV website, deployed as a Cloudflare Worker.

## Endpoints

- `GET /health`
- `GET /profile`
- `POST /contact` currently returns `501` until a contact provider is selected.

## Local Development

Install dependencies:

```shell
pnpm install
```

Run the Worker locally:

```shell
pnpm dev
```

Local dev needs a `.dev.vars` file (gitignored) to relax CORS, since the
production value in `wrangler.jsonc` only allows the deployed frontend origin:

```shell
echo "CORS_ORIGIN=*" > .dev.vars
```

Run checks:

```shell
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Deployment

Deployment is wired into CI but disabled by default. The `deploy` job runs only
when the repository variable `CLOUDFLARE_DEPLOY_ENABLED` is set to `true`.

Required GitHub repository secrets:

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

Required GitHub repository variable:

- `CLOUDFLARE_DEPLOY_ENABLED=true`

The current API is public and read-only, so `wrangler.jsonc` allows all CORS
origins. Tighten `CORS_ORIGIN` to the production frontend URL before enabling a
real contact endpoint.
