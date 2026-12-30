# csandovalc.dev

Source code of [csandovalc.dev](https://csandovalc.dev), the personal portfolio and blog of Carlos Sandoval.

It is a static site. [Astro](https://astro.build) turns components, typed data files and Markdown posts into plain HTML and CSS at build time, and [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/) serves the result as static assets. There is no backend, no database and no client-side framework. The only JavaScript a visitor receives is a small theme switch and, in production, the Cloudflare Web Analytics beacon.

The code and its documentation are in English. The site content is in Spanish.

## What it includes

- Home, projects, about and blog pages, plus a 404 page.
- Experience, education, projects and skills stored as typed TypeScript data in `src/data/`, apart from the markup.
- A blog written in Markdown with drafts, code highlighting and an RSS feed at `/rss.xml`.
- A dark theme by default and a light theme the visitor can switch to. The choice is saved in the browser.
- A Content Security Policy that starts from `default-src 'none'` and allows each script and style by its hash, with security headers on every response.
- A sitemap, `robots.txt`, `/.well-known/security.txt` and `/version.json`, which reports the version and commit that are live.
- Checks on every pull request, a deploy on every merge to `main`, automated releases and a scheduled check of the live site.

## How it works

```mermaid
flowchart LR
  content["src/data, src/content, src/pages"] --> build["astro build"]
  build --> dist["dist/ (static files)"]
  dist --> deploy["wrangler deploy"]
  deploy --> worker["Cloudflare Worker (static assets)"]
  worker --> site["csandovalc.dev"]
```

1. A pull request runs the CI workflow: formatting, type check, production build, Lighthouse budgets, commit message lint and dependency review.
2. Merging to `main` runs the deploy workflow. It builds the site with the commit hash, uploads it with Wrangler and then requests `/version.json` until the live site reports that commit. It also checks that the main pages respond and send the security headers.
3. Release Please keeps a release pull request open. Merging it bumps the version, updates `CHANGELOG.md` and publishes a tag and a GitHub release.
4. Every 30 minutes the monitor workflow repeats the page and header checks against the live site.

[docs/architecture.md](docs/architecture.md) explains the build, the content model, the themes and the security model. [docs/deployment.md](docs/deployment.md) covers the Cloudflare and GitHub setup.

## Getting started

You need Node.js 26 (see `.node-version`) and pnpm 12.

```bash
git clone https://github.com/CarlosSandoval-03/portfolio.git
cd portfolio
pnpm install
pnpm dev
```

The dev server runs at `http://localhost:4321`. `pnpm install` also sets up the git hook that validates commit messages.

## Commands

| Command             | Action                                                |
| :------------------ | :---------------------------------------------------- |
| `pnpm dev`          | Start the dev server at `localhost:4321`              |
| `pnpm build`        | Build the production site into `./dist/`              |
| `pnpm preview`      | Serve the production build locally                    |
| `pnpm check`        | Type-check the project                                |
| `pnpm format`       | Format the code with Prettier                         |
| `pnpm format:check` | Verify formatting without writing                     |
| `pnpm deploy`       | Build and deploy to Cloudflare (CI does this for you) |

The Content Security Policy is only added to production builds. To test it together with the response headers, run `pnpm build` and then `pnpm exec wrangler dev`, which serves `dist/` with the same runtime Cloudflare uses.

## Project structure

```text
src/
├── components/        UI components shared by the pages
├── config/            Site metadata, navigation and build info
├── content/blog/      Blog posts in Markdown
├── content.config.ts  Schema of the blog collection
├── data/              Experience, education, projects and skills
├── layouts/           Base page layout
├── pages/             Routes and static endpoints
├── styles/            Theme tokens, global styles and post typography
└── utils/             Date formatting and post queries
public/
└── _headers           Security and cache headers served by Cloudflare
scripts/
└── check-site.mjs     Uptime, security header and deploy verification
docs/                  Architecture and deployment guides
.github/               Workflows, the shared setup action and Dependabot
```

## Where the content lives

| To change                                         | Edit                                                                                                                   |
| :------------------------------------------------ | :--------------------------------------------------------------------------------------------------------------------- |
| Name, role, description, navigation, social links | `src/config/site.ts`                                                                                                   |
| Jobs, research and long-running projects          | `src/data/experience.ts`                                                                                               |
| Studies                                           | `src/data/education.ts`                                                                                                |
| Project cards and their links                     | `src/data/projects.ts`                                                                                                 |
| Skills                                            | `src/data/skills.ts`                                                                                                   |
| Home introduction and the about page biography    | `src/pages/index.astro` and `src/pages/about.astro`                                                                    |
| Blog posts                                        | `src/content/blog/`                                                                                                    |
| The domain                                        | `astro.config.mjs`, `wrangler.jsonc`, `public/robots.txt`, `scripts/check-site.mjs` and `.github/workflows/deploy.yml` |

The data files export typed arrays, so `pnpm check` reports an entry with a missing or misspelled field.

## Writing a post

Posts are Markdown files in `src/content/blog/`. The file name is the URL: `my-post.md` is served at `/blog/my-post`. Copy `plantilla.md` to start one.

| Field         | Required | Purpose                                          |
| ------------- | -------- | ------------------------------------------------ |
| `title`       | Yes      | Post title                                       |
| `description` | Yes      | Summary shown in the list, metadata and the feed |
| `pubDate`     | Yes      | Publication date (`YYYY-MM-DD`)                  |
| `updatedDate` | No       | Date of the last update                          |
| `tags`        | No       | List of tags                                     |
| `draft`       | No       | `true` hides the post from production builds     |

Drafts are visible with `pnpm dev` and left out of `pnpm build`, the sitemap and the RSS feed. The build fails if a post is missing a required field.

## Making a change

`main` is protected. Changes arrive through pull requests, commits must be signed, and three checks have to pass before merging: "Format, types, build and Lighthouse", "Conventional commits" and "Dependency review".

Before opening a pull request, run the same checks locally:

```bash
pnpm format:check
pnpm check
pnpm build
```

Commits follow [Conventional Commits](https://www.conventionalcommits.org). A `commit-msg` hook validates them locally and CI validates them again. Besides the standard types, `content` is available for posts and copy changes:

```text
content(blog): add a post about static analysis
fix(deploy): retry the site check while the domain is unreachable
```

## Releases

Versions follow [Semantic Versioning](https://semver.org). [Release Please](https://github.com/googleapis/release-please) reads the commit messages on `main` and keeps a release pull request up to date. Merging it bumps the version in `package.json`, updates `CHANGELOG.md`, creates the tag and publishes the GitHub release. The site footer and `/version.json` show the version that is live.

## Security

Report a vulnerability privately through [GitHub security advisories](https://github.com/CarlosSandoval-03/portfolio/security/advisories/new). The site publishes the same address in `/.well-known/security.txt`.

The security model and the rules it imposes on the code are described in [docs/architecture.md](docs/architecture.md#security-model).

## License

Released under the [MIT License](LICENSE).
