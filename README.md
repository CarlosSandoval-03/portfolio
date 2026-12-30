# Portfolio

Personal portfolio and blog served at [csandovalc.dev](https://csandovalc.dev). Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com), deployed to [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/) as static assets.

## Requirements

- Node.js 26 (see `.node-version`)
- pnpm 12

## Commands

| Command             | Action                                                |
| :------------------ | :---------------------------------------------------- |
| `pnpm install`      | Install dependencies and the git hooks                |
| `pnpm dev`          | Start the dev server at `localhost:4321`              |
| `pnpm build`        | Build the production site into `./dist/`              |
| `pnpm preview`      | Serve the production build locally                    |
| `pnpm check`        | Type-check the project                                |
| `pnpm format`       | Format the code with Prettier                         |
| `pnpm format:check` | Verify formatting without writing                     |
| `pnpm deploy`       | Build and deploy to Cloudflare (CI does this for you) |

The Content Security Policy is only emitted in production builds. To test it together with the response headers, run `pnpm build` and then `pnpm exec wrangler dev`.

## Structure

```text
src/
├── components/   Reusable UI components
├── config/       Site metadata, navigation and build info
├── data/         Experience, education, projects and skills
├── layouts/      Base page layout
├── pages/        Routes and static endpoints
├── styles/       Global styles and theme tokens
└── utils/        Shared helpers
public/
└── _headers      Security and cache headers served by Cloudflare
scripts/
└── check-site.mjs  Uptime, security header and deploy verification
```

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

Drafts are visible with `pnpm dev` and left out of `pnpm build`, the sitemap and the RSS feed at `/rss.xml`.

## Commits and releases

Commits follow [Conventional Commits](https://www.conventionalcommits.org) and are validated locally by a `commit-msg` hook and in CI. Besides the standard types, `content` is available for posts and copy changes.

Versions follow [Semantic Versioning](https://semver.org). [Release Please](https://github.com/googleapis/release-please) keeps a release pull request open on `main`; merging it bumps the version, updates `CHANGELOG.md` and publishes a GitHub release.

## Deployment and operations

Every push to `main` is verified, deployed to Cloudflare and smoke-tested. See [docs/deployment.md](docs/deployment.md) for the one-time setup, the security hardening checklist and where to find metrics.
