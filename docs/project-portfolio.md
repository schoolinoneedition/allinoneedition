# Public project portfolio — December 2026

This page brings together public engineering evidence across projects in the schoolinoneedition GitHub account. It distinguishes existing source, draft improvements, local validation, and hosted availability. This work includes AI-assisted implementation and review. No claim is made about unaided contributions, active users, revenue, release status, or eligibility for third-party programs.

## All in One Edition — flagship browser hub

- [Repository](https://github.com/schoolinoneedition/allinoneedition)
- [Consolidated integration PR #192](https://github.com/schoolinoneedition/allinoneedition/pull/192)
- [Passing GitHub Actions run for the integrated code](https://github.com/schoolinoneedition/allinoneedition/actions/runs/52349256215)
- [Exact tested integration commit](https://github.com/schoolinoneedition/allinoneedition/commit/ef25a7926543a5cacc47212245666bc8868e9802)
- [Game Shelf cross-tab regression](https://github.com/schoolinoneedition/allinoneedition/pull/172)
- [Isolated HTML player regression](https://github.com/schoolinoneedition/allinoneedition/pull/175)
- [Configured public homepage](https://allinoneedition.vercel.app/)

Scope: a browser game catalogue, original mini-games, study tools, account and community UI, creative tools, an owner studio and host integrations. The integration candidate touched 39 files and brought together 110 independently reviewed changes. Local validation passed 34 configured checks and syntax checks for 30 scripts across 25 HTML pages; the integrated GitHub Actions run succeeded. The base catalogue audit counted 976 unique entries with no duplicate URL groups or missing mandatory fields. Catalogue entries include third-party game links; the count is not a claim that all games are original or playable.

The changes remain draft and are not represented as the current live website. Device, browser and external service verification still matter before release.

## TheBestTimesTables — maths practice prototype

- [Repository](https://github.com/schoolinoneedition/thebesttimestables)
- [Practice engine, honest availability and regression tests PR #1](https://github.com/schoolinoneedition/thebesttimestables/pull/1)
- [Test source](https://github.com/schoolinoneedition/thebesttimestables/blob/review-20261228/math-practice/practice.test.cjs)

Scope: eight local themed arithmetic challenges, ten-question rounds, unique answer options, device-local favourites and practice points. A local test passed 2,500 generated arithmetic questions plus RNG and storage edge cases. The repository does not contain Unity assets or a verified multiplayer backend. The improvement is a draft PR, not a hosted release.

## Nuffin — creator and VR project portfolio

- [Repository](https://github.com/schoolinoneedition/nuffinfr)
- [Accessibility and navigation checks PR #1](https://github.com/schoolinoneedition/nuffinfr/pull/1)
- [Test source](https://github.com/schoolinoneedition/nuffinfr/blob/review-20261228/accessible-portfolio/tests/site-contract.cjs)
- [Configured portfolio homepage](https://nuffinfr.vercel.app/)
- [VR development gallery](https://nuffinfr.vercel.app/vr-games)

Scope: eight directory-index pages, a dedicated VR development gallery, local artwork and accessible navigation. An eight-page route, current-navigation, skip-link and asset-reference test passed locally. The VR project is in development; its portfolio does not establish that the actual VR build is released. The tested changes remain draft.

## Additional source example: Talk Manager

- [Repository and setup documentation](https://github.com/schoolinoneedition/talkmanager)

A Supabase-backed dashboard prototype with authentication and storage schema in its public source. Its documentation explicitly identifies missing bot workers and moderation/analytics/publishing integration. No new changes or independent live tests are claimed here.

## Review guidance

Review the code and tests first. The consolidated AIO candidate is the recommended review target instead of merging its overlapping component drafts independently. Public repository and test links are evidence of engineering work; production uptime, actual traffic and live integrations are separate claims that have not been verified in this audit.
