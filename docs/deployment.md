# Deployment, security and observability

## How it works

| Workflow      | Trigger          | What it does                                                                                          |
| :------------ | :--------------- | :---------------------------------------------------------------------------------------------------- |
| `ci.yml`      | Pull requests    | Formatting, type check, build, Lighthouse budgets, commit message lint and dependency review          |
| `deploy.yml`  | Push to `main`   | Verifies, builds, runs `wrangler deploy` and checks that the live site serves the new commit          |
| `release.yml` | Push to `main`   | Maintains the Release Please pull request, the changelog, tags and GitHub releases                    |
| `monitor.yml` | Every 30 minutes | Checks that the main pages respond, that unknown routes return 404 and that security headers are sent |

The site is a Cloudflare Worker with static assets only, so there is no server code to attack or patch. `wrangler.jsonc` binds it to `csandovalc.dev` and disables the `workers.dev` subdomain and preview URLs, which leaves the custom domain as the only entry point.

## One-time setup

### 1. Cloudflare API token

1. In the Cloudflare dashboard open **My Profile → API Tokens → Create Token** and start from the **Edit Cloudflare Workers** template.
2. Under **Account Resources** include only your account. Under **Zone Resources** include only `csandovalc.dev`.
3. Set an expiration date and rotate the token when it expires.
4. Copy the token and your **Account ID** (shown on the Workers overview page).

### 2. GitHub environment

In the repository open **Settings → Environments → New environment** and create `production`.

| Kind     | Name                         | Value                                |
| :------- | :--------------------------- | :----------------------------------- |
| Secret   | `CLOUDFLARE_API_TOKEN`       | The token from the previous step     |
| Secret   | `CLOUDFLARE_ACCOUNT_ID`      | Your Cloudflare account ID           |
| Variable | `CLOUDFLARE_ANALYTICS_TOKEN` | The Web Analytics token (see step 4) |

Under **Deployment branches and tags** allow only `main`, so no other branch can read the secrets.

### 3. First deploy

Before the first deploy, make sure the zone has no `A`, `AAAA` or `CNAME` record for the apex `csandovalc.dev`. Cloudflare creates the DNS record and the certificate when the Worker claims the custom domain.

Push to `main`. The deploy workflow creates the Worker, attaches the domain and verifies the result.

### 4. Web Analytics

1. In the Cloudflare dashboard open **Analytics & Logs → Web Analytics → Add a site** and enter `csandovalc.dev`.
2. Choose the manual JavaScript snippet and copy the `token` value from it.
3. Save it as the `CLOUDFLARE_ANALYTICS_TOKEN` variable of the `production` environment and re-run the deploy workflow.
4. Turn off automatic injection for the site so visits are not counted twice.

The token is public by design because it ships in the page HTML. The beacon is cookieless and is only loaded in production builds.

### 5. Release Please

In **Settings → Actions → General → Workflow permissions** enable **Allow GitHub Actions to create and approve pull requests**. Keep the default token permissions read-only; each workflow requests what it needs.

## Hardening checklist

### Cloudflare account and zone

- [ ] Protect the Cloudflare account with a passkey or hardware security key.
- [ ] Enable **DNSSEC** for the zone. With Cloudflare Registrar the DS record is published for you.
- [ ] **SSL/TLS → Edge Certificates**: enable Always Use HTTPS and TLS 1.3, and set the minimum TLS version to 1.2 or higher.
- [ ] **Email → DNS records**: if the domain will not send email, publish `v=spf1 -all` and a DMARC record with `p=reject` so nobody can spoof it.
- [ ] Keep **Rocket Loader** and **Email Address Obfuscation** disabled. Both inject scripts that the Content Security Policy blocks.
- [ ] After enabling any bot or challenge feature, open the site and confirm the browser console shows no CSP violations.
- [ ] Optional: add a Redirect Rule from `www.csandovalc.dev` to the apex domain.

### GitHub repository

- [ ] Protect the GitHub account with a passkey or hardware security key.
- [ ] Add a ruleset for `main`: require signed commits, block force pushes and deletions, and require the CI checks to pass.
- [ ] Enable **Private vulnerability reporting**. `/.well-known/security.txt` points researchers to it.
- [ ] Enable Dependabot alerts and security updates, secret scanning with push protection, and CodeQL default setup.
- [ ] Optional: add yourself as a required reviewer of the `production` environment to approve each deploy manually.

### Already enforced by the code

- Content Security Policy with `default-src 'none'` and per-page hashes for every script and style. There is no `unsafe-inline` and no `unsafe-eval`.
- `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy` and `Cross-Origin-Resource-Policy` on every response (`public/_headers`).
- GitHub Actions pinned to full commit hashes, read-only default permissions and no persisted checkout credentials.
- Deploy secrets scoped to the `production` environment.
- Dependency install scripts blocked unless explicitly allowed (`pnpm-workspace.yaml`).
- Dependabot updates with a seven-day cooldown and dependency review on pull requests.

## Observability

| Question                              | Where to look                                                                 |
| :------------------------------------ | :---------------------------------------------------------------------------- |
| How many people visit, and from where | Cloudflare **Web Analytics**                                                  |
| Is the site fast for real users       | Core Web Vitals in Cloudflare **Web Analytics**                               |
| Requests, errors and cache ratio      | Cloudflare **Workers & Pages → portfolio → Metrics** and the zone's Analytics |
| Blocked or suspicious traffic         | Cloudflare **Security → Events**                                              |
| Is the site up and correctly hardened | The **Monitor** workflow in GitHub Actions; GitHub emails you when it fails   |
| Which version is live                 | `https://csandovalc.dev/version.json` and the site footer                     |
| Did a change slow the site down       | Lighthouse reports attached to each CI run                                    |

GitHub pauses scheduled workflows after 60 days without repository activity. Re-enable **Monitor** from the Actions tab if that happens.

Workers Logs are not enabled because requests for static assets never invoke Worker code, so there would be nothing to log.
