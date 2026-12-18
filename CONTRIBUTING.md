# Contributing

## Edit the guide

Use the edit link on a guide page to fix a typo or update a short section. For larger changes, clone the repository and use Node.js 24.

```sh
npm ci
npm run docs:dev
```

Guide pages live in `src/content/docs`. Add new pages to the sidebar in `astro.config.mjs`. Use headings that name the task, give the exact Explorer path or Config key, and include the steps needed to finish it.

Run `npm run docs:build` and check the affected pages and links before opening a pull request. Pull requests also build the site in GitHub Actions. Add `[skip notify]` to the pull request title for a change that doesn't need a Discord announcement.

## Generate the API reference

`npm run docs:dev` and `npm run docs:build` both run `npm run docs:api` before Astro starts. Run the API command again after editing Luau while the dev server is open.

The generator uses the checkout named by `ASCENT_SOURCE`, then a sibling `Multi-Tower-Kit` or `Ascent-Kit` checkout. When none is present it downloads the [public source](https://github.com/Vexx3/Ascent-Kit) to a temporary directory. This needs Git. LuauDocs downloads Lute on its first run. Set `LUAUDOCS_LUTE` to use an installed binary.

Edit the declarations and `---` comments in the kit to change signatures and field descriptions. To expose another module, add its path and guide to `scripts/generate-api.mjs`. The script reads [LuauDocs’ JSON model](https://luaudocs.pages.dev/guide/reference/doc-model) and writes Starlight pages under `src/content/docs/reference/`. Git ignores that directory. Keep examples and setup steps in `src/content/docs/guide/`.

## Report a bug

Use the [bug report form](https://github.com/Vexx3/Ascent/issues/new?template=bug_report.yml). Include your Ascent version, the steps to reproduce the problem, and the Output message or the plugin's **Print a report for support** output.

If you have a fix, include the changed lines and the script's Explorer path. Share complete kit scripts or place files privately in the [Ascent Discord](https://discord.gg/z7Q4drgpCt). Remove webhook URLs, API keys, and other credentials from anything you post.

## Request a feature

Use the [feature request form](https://github.com/Vexx3/Ascent/issues/new?template=feature_request.yml) to explain what you want to do in your game. Use [Discussions](https://github.com/Vexx3/Ascent/discussions) for ideas that need more discussion.
