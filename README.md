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

Run checks:

```shell
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Deployment

Deployment is intentionally not enabled yet. Once the Cloudflare Worker exists
and repository secrets are configured, add a deployment workflow that calls:

```yaml
uses: Jausseau/platform-ci/.github/workflows/cloudflare-worker-deploy.yml@master
```

Required GitHub secrets:

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`
