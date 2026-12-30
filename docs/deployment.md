# Deployment and operations

This guide describes how the site is deployed to Cloudflare, how the GitHub repository is protected and where to look when something fails. [architecture.md](architecture.md) explains what the workflows do.

## How a change reaches production

1. Open a pull request against `main`. CI has to pass.
2. Merge it. The deploy workflow builds the site, runs `wrangler deploy` and checks the live site. It needs no manual approval.
3. When you want to cut a version, merge the Release Please pull request. That merge is also deployed, and the footer starts showing the new version.

To undo a change, revert its commit through a pull request. The deploy workflow publishes the result like any other merge.

## One-time setup

### 1. Cloudflare API token

1. In the Cloudflare dashboard open My Profile > API Tokens > Create Token and start from the "Edit Cloudflare Workers" template.
2. Under Account Resources include only your account. Under Zone Resources include only `csandovalc.dev`.
3. Set an expiration date and rotate the token when it expires.
4. Copy the token and your Account ID, which is shown on the Workers overview page.

The template grants more than this site uses. "Workers Scripts: Edit" on the account and "Workers Routes: Edit" on the zone are enough to deploy.

### 2. GitHub environment

In the repository open Settings > Environments > New environment and create `production`.

| Kind     | Name                         | Value                                |
| :------- | :--------------------------- | :----------------------------------- |
| Secret   | `CLOUDFLARE_API_TOKEN`       | The token from the previous step     |
| Secret   | `CLOUDFLARE_ACCOUNT_ID`      | Your Cloudflare account ID           |
| Variable | `CLOUDFLARE_ANALYTICS_TOKEN` | The Web Analytics token (see step 4) |

Under "Deployment branches and tags" allow only `main`, so no other branch can read the secrets.

### 3. First deploy

Before the first deploy, make sure the zone has no `A`, `AAAA` or `CNAME` record for the apex `csandovalc.dev`. Cloudflare creates the DNS record and the certificate when the Worker claims the custom domain.

Merge to `main`. The deploy workflow creates the Worker, attaches the domain and verifies the result. The verification waits up to a minute for the new DNS record to resolve.

### 4. Web Analytics

1. In the Cloudflare dashboard open Analytics & Logs > Web Analytics > Add a site and enter `csandovalc.dev`.
2. Choose the manual JavaScript snippet and copy the `token` value from it.
3. Save it as the `CLOUDFLARE_ANALYTICS_TOKEN` variable of the `production` environment and re-run the deploy workflow.
4. Turn off automatic injection for the site so visits are not counted twice.

The token is public because it ships in the page HTML.

### 5. Release Please

In Settings > Actions > General > Workflow permissions enable "Allow GitHub Actions to create and approve pull requests". Keep the default token permissions read-only. Each workflow requests what it needs.

## Repository protection

Two rulesets are active under Settings > Rules > Rulesets.

"Protect main" applies to the default branch:

- The branch cannot be deleted or force-pushed.
- Commits must be signed.
- Changes need a pull request. No approvals are required, because the repository has one maintainer, but review threads have to be resolved.
- Three checks must pass on an up-to-date branch: "Format, types, build and Lighthouse", "Conventional commits" and "Dependency review". The names come from the jobs in `ci.yml`, so renaming a job means updating the ruleset.
- Only merge commits and squash merges are allowed. A rebase merge rewrites the commits without a signature and the signature rule rejects it.
- Repository administrators can bypass the rules on a pull request, never on a direct push.

"Protect release tags" stops anyone from deleting or moving the `v*` tags that Release Please creates.

Use "Squash and merge" for a pull request with a single change. A merge commit that reuses the pull request title makes Release Please list the same change twice in the changelog.

## Hardening checklist

### Cloudflare account and zone

- [ ] Protect the Cloudflare account with a passkey or hardware security key.
- [ ] Enable DNSSEC for the zone. With Cloudflare Registrar the DS record is published for you.
- [ ] In SSL/TLS > Edge Certificates, enable Always Use HTTPS and TLS 1.3, and set the minimum TLS version to 1.2 or higher.
- [ ] If the domain will not send email, publish `v=spf1 -all`, an empty DKIM key for `*._domainkey` and a DMARC record with `p=reject`, so nobody can spoof it. The Email Record Creator under DNS > Settings generates all three.
- [ ] Keep Rocket Loader and Email Address Obfuscation disabled. Both inject scripts that the Content Security Policy blocks.
- [ ] After enabling any bot or challenge feature, open the site and confirm the browser console shows no CSP violations.
- [ ] Optional: add a Redirect Rule from `www.csandovalc.dev` to the apex domain.

### GitHub repository

- [ ] Protect the GitHub account with a passkey or hardware security key.
- [ ] Add the two rulesets described above.
- [ ] Enable private vulnerability reporting. `/.well-known/security.txt` points researchers to it.
- [ ] Enable Dependabot alerts and security updates, secret scanning with push protection, and CodeQL default setup.
- [ ] Optional: add yourself as a required reviewer of the `production` environment to approve each deploy by hand. `main` already requires a pull request and passing checks, so this adds one click per deploy and little protection for a single maintainer.

### Already enforced by the code

- A Content Security Policy with `default-src 'none'` and per-page hashes for every script and style, without `unsafe-inline` or `unsafe-eval`.
- `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy` and `Cross-Origin-Resource-Policy` on every response (`public/_headers`).
- GitHub Actions pinned to full commit hashes, read-only default permissions and no persisted checkout credentials.
- Deploy secrets scoped to the `production` environment.
- Dependency install scripts blocked unless explicitly allowed (`pnpm-workspace.yaml`).
- Dependabot updates with a seven-day cooldown and dependency review on pull requests.

## Observability

| Question                              | Where to look                                                             |
| :------------------------------------ | :------------------------------------------------------------------------ |
| How many people visit, and from where | Cloudflare Web Analytics                                                  |
| Is the site fast for real users       | Core Web Vitals in Cloudflare Web Analytics                               |
| Requests, errors and cache ratio      | Cloudflare Workers & Pages > portfolio > Metrics and the zone's Analytics |
| Blocked or suspicious traffic         | Cloudflare Security > Events                                              |
| Is the site up and correctly hardened | The Monitor workflow in GitHub Actions. GitHub emails you when it fails   |
| Which version is live                 | `https://csandovalc.dev/version.json` and the site footer                 |
| Did a change slow the site down       | Lighthouse reports attached to each CI run                                |

Workers Logs are not enabled because requests for static assets never invoke Worker code, so there would be nothing to log.

## Troubleshooting

### The deploy fails at `wrangler deploy` asking for `CLOUDFLARE_API_TOKEN`

The `production` environment has no secrets yet, or the token expired. Add or rotate them (setup steps 1 and 2) and re-run the workflow.

### The release workflow fails with "GitHub Actions is not permitted to create or approve pull requests"

Enable the permission from setup step 5 and re-run it.

### The Release Please pull request cannot be merged

Release Please pushes to that pull request with the Actions token, and GitHub holds the CI run until a maintainer approves it. Open the pull request and choose "Approve and run workflows".

### Web Analytics does not count your own visits

An ad blocker or tracking protection is blocking `static.cloudflareinsights.com`. The browser's network panel shows the request as `ERR_BLOCKED_BY_CLIENT`. Try a window without extensions.

### A Dependabot pull request for TypeScript 7 fails the type check

`@astrojs/check` does not support TypeScript 7. `.github/dependabot.yml` ignores TypeScript major updates. Remove that rule once `@astrojs/check` supports it.

### The Monitor workflow stopped running

GitHub pauses scheduled workflows after 60 days without repository activity. Re-enable Monitor from the Actions tab.
