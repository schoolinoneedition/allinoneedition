# All in One Edition

A browser-based hub for original mini-games, study tools, personalisation, community features and creative tools.

## Review the project

| Area | Location |
| --- | --- |
| Main hub and game catalogue | `index.html` |
| Original games | `games/`, `play/` |
| Study tools | `study.html` |
| Community and account UI | `social.html`, `party-gaming.js`, `backend-features.js` |
| Episode tracking | `anime.html` |
| Owner tools | `owner.html` |
| Hosting routes | `vercel.json` |
| Database migrations | `supabase/migrations/` |
| Automated checks | `tests/`, `.github/workflows/frontend-syntax.yml` |

## Local review

Use Node.js 22. From a checkout of this repository, run:

```sh
node scripts/audit-games.cjs
node tests/game-shelf.cjs
node tests/3x3-originals.cjs
node tests/frontend-contracts.cjs
python3 -m http.server 8000
```

Open `http://localhost:8000/index.html` for static inspection. Direct HTML filenames work without hosting rewrites; use a correctly configured environment to test clean URLs, authenticated features and serverless routes. A static preview does not emulate the database, Supabase authentication or media workers. Do not use real private data in a local test.

## What is and is not included

The repository contains original browser games and a catalogue of links to third-party games. The links do not establish ownership of the referenced game assets. Episode tracking is not a guarantee that every episode is playable. AI, database, media and account services depend on configuration, credentials and service availability. Never commit credentials or assume a passing static check proves production behaviour.

## Review workflow

Open a focused pull request with the reason for the change, test results and known limitations. Review CI output and the changed code before merging. Changes to the same application file may require reconciliation and retesting. Do not merge or deploy changes solely to increase contribution counts.

The existing GitHub Actions workflow runs frontend contract checks, the catalogue audit and worker dry-run builds. Browser, device and live service verification remain separate review steps.

See [original game documentation](games/README.md) for controls and asset provenance.

## Public project portfolio

See the [verified project portfolio and evidence links](docs/project-portfolio.md) for the related projects, scope and test results.
