# bloom-cors-proxy

Cloudflare Worker that fronts `bloom.civic.ai` and `polis.comhairle.scot` without requiring changes to the upstream app or Polis service.

## What it does

- Rewrites the Bloom app runtime so Polis API calls go through a same-origin proxy path.
- Proxies `/_ _polis/*` and `/api/v3/*` to `https://polis.comhairle.scot`.
- Proxies the fixed Polis report to `https://bloom.civic.ai/report/`.
- Rewrites report asset paths and report-specific links.
- Applies branding and small UX fixes at the edge through HTML and JS response rewriting.

## Files

- [`src/index.js`](./src/index.js): Worker entrypoint
- [`wrangler.jsonc`](./wrangler.jsonc): Wrangler config

## Development

Install dependencies:

```sh
npm install
```

Run locally:

```sh
npm run dev
```

Deploy:

```sh
npm run deploy
```

## Secrets

This repository is intentionally secret-free.

- Do not commit `.env`, `.dev.vars`, or any Cloudflare API tokens.
- Wrangler should read credentials from your local environment or Cloudflare auth state.

## License

GNU Affero General Public License v3.0 or later.

