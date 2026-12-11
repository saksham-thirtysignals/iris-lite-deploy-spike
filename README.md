# iris-lite-deploy-spike

Throwaway spike for Linear IRIS-245: what does the "Deploy to Cloudflare" button do with a
Durable Object app that lives in a subfolder? Dummy code only, no secrets.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/saksham-thirtysignals/iris-lite-deploy-spike/tree/main/template)

Plain link: https://deploy.workers.cloudflare.com/?url=https://github.com/saksham-thirtysignals/iris-lite-deploy-spike/tree/main/template

## Layout

- `template/` is the app the button deploys (a Worker, two SQLite Durable Object classes
  `IrisChannel` and `IrisWorkspace`, an `AI` binding, `nodejs_compat`).
- `template/.dev.vars.example` and `template/package.json` (`cloudflare.bindings`) feed the deploy form.

## Check locally (no deploy)

```sh
cd template && npm ci && npx wrangler deploy --dry-run --outdir dist
```

Worker name is `iris-lite-saksham-deploy-spike`; the shared Cloudflare account needs `iris-lite-<person>-<thing>`.
