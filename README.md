# Halalan 2028

[Halalan 2028](https://halalan.bettergov.ph/) is BetterGov.ph’s nonpartisan voter guide for the 2028 Philippine elections. It covers 61 ways to check a candidate’s public record, connections and commitments. It offers educational examples and links to original records. It does not collect candidate ratings, endorsements or personal notes.

Read the guide in [English](https://halalan.bettergov.ph/?lang=en), [Filipino](https://halalan.bettergov.ph/?lang=fil), [Taglish](https://halalan.bettergov.ph/?lang=taglish) or [Bisaya (Cebuano)](https://halalan.bettergov.ph/?lang=bisaya).

## Run locally

Use Node.js 22.12 or newer and npm. The site uses React, TypeScript and Vite.

```sh
npm ci
npm run dev
```

Development and preview share fixed port 5169. Run one at a time. Both bind to the loopback interface by default. To run on a private network, set `HALALAN_HOST` to the machine’s private IPv4 address in an untracked `.env.local` file.

## Build and test

```sh
npx playwright install --only-shell chromium
npm run build
npm run preview
```

Run `npm test` in a second terminal. The browser tests cover the guide, search, language switching, source links, mobile navigation and poster downloads. Set `BASE_URL` to test another deployment or `CHROMIUM_PATH` to use an installed Chromium executable.

## Edit the guide

- Keep the topic and check IDs in `src/checklist.ts` stable. The translated checks in `src/filipino.ts`, `src/taglish.ts` and `src/bisaya.ts` use the same IDs. The interface text lives in `src/ui.ts`.
- The examples in `src/lessons.ts`, `src/taglishResources.ts` and `src/bisayaResources.ts` are hypothetical. Use the same evidence standards in each edition.
- The [source directory](https://halalan.bettergov.ph/#sources) lists BetterGov.ph research tools and [government records](https://halalan.bettergov.ph/#sources/records). When adding a source, give it an ID and descriptions in `src/sources.ts`, add both translations in the Taglish and Bisaya resource files, link the ID to relevant checks and update the browser tests.

The guide remembers only the language preference. A URL such as [the Bisaya guide to political dynasties](https://halalan.bettergov.ph/?lang=bisaya#independence/dynasty) opens a specific check. Search runs in the browser and includes English labels and source names and URLs.

## Print and share

Each poster covers 38 prompts on a single A4 page. The high-resolution PNGs measure 2880 × 3600 pixels.

| Edition | Print | Share |
| --- | --- | --- |
| English | [PDF](public/2028-candidate-checklist.pdf) | [PNG](public/2028-candidate-checklist.png) |
| Taglish | [PDF](public/2028-candidate-checklist-taglish.pdf) | [PNG](public/2028-candidate-checklist-taglish.png) |
| Bisaya | [PDF](public/2028-candidate-checklist-bisaya.pdf) | [PNG](public/2028-candidate-checklist-bisaya.png) |

The poster templates, shared stylesheet and source illustrations are in `artwork/`. Run `npm run poster` to render all editions or `npm run poster -- bisaya` for one. Verify the print layout, margins and QR destination before rebuilding the site.

## Deploy

The `bettergov-halalan` Cloudflare Worker serves the static build from `dist/`. The custom domain is configured in `wrangler.jsonc`. With authorized Wrangler credentials, use `npm run deploy` and verify the release with `BASE_URL=https://halalan.bettergov.ph/ npm test`. Keep credentials outside the repository.

## License

Halalan follows [BetterGov.ph’s licensing approach](https://github.com/bettergovph/bettergov#license).

- **Software** is available under the [MIT License](LICENSE). This includes application code, styles, tests and the poster generation scripts.
- **Original content** is available under [CC BY-NC-ND 4.0](LICENSE-CONTENT). This covers the guide text, examples, translations, illustrations and posters, including text stored in code and templates.

You may print and share unchanged copies of the guide and posters for noncommercial purposes. Credit BetterGov.ph and include a link to the license. For example, use “[Halalan 2028](https://halalan.bettergov.ph/) by BetterGov.ph contributors, [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/).”

You may also share proposed edits to the content in GitHub forks and pull requests solely to contribute to Halalan.

The BetterGov.ph name and logos are reserved. You may keep them on the original posters when sharing them under the terms above. Third-party material and linked records retain their own terms. See the [third-party notices](THIRD-PARTY-NOTICES.txt) for React, Lucide and Inter.
