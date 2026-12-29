# Buy me a Spezi

A one-page site where you can buy me a Spezi, or several. Choose between Paulaner Spezi, Krombacher Spezi Zero and Spezi Zero, pick a number, and the button takes you to PayPal with one euro per bottle filled in. Live at [buymeaspezi.com](https://buymeaspezi.com).

It is a static [Astro](https://astro.build) site styled with [Tailwind CSS](https://tailwindcss.com), in German at `/` and in English at `/en`.

## Development

You need Node 24 and pnpm 11, or Nix: `nix develop` gives you both.

```sh
pnpm install
pnpm dev
```

| Command        | What it does                     |
| :------------- | :------------------------------- |
| `pnpm dev`     | Dev server at `localhost:4321`   |
| `pnpm build`   | Production build in `dist/`      |
| `pnpm preview` | Serves that build locally        |
| `nix build`    | Builds the site as a Nix package |

## Where things are

- `src/i18n/ui.ts`: all texts, in both languages
- `src/components/MainPage.astro`: the page itself, including the bottles and crates, the counters and the PayPal link
- `src/components/Imprint.astro`: the imprint

Want to use it for yourself? Change the PayPal link at the top of `MainPage.astro`, the texts, the imprint and the `site` in `astro.config.mjs`.

## Updating dependencies

After any change to `pnpm-lock.yaml`, the `hash` in `nix/package.nix` has to change too. Replace it with an empty string, run `nix build`, and copy the hash from the error message.

## License

Copyright © Lucas (Keyruu). Licensed under the [EUPL-1.2](LICENSE).

This covers the code and texts. The brand names belong to their owners, and this project is not affiliated with them.
