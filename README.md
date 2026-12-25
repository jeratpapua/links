# links

The official links page of JERAT Papua (Jaringan Masyarakat Papua), an NGO working on indigenous peoples' advocacy, ecological justice and collective rights in Papua.

**Live site:** [links.jeratpapua.org](https://links.jeratpapua.org)

![Preview of the links page](public/assets/preview.png)

## Tech Stack

- [Astro](https://astro.build)
- [Tailwind CSS](https://tailwindcss.com)
- [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/) for hosting

## Getting Started

You need [Node.js](https://nodejs.org) 22.23.4 or later and [pnpm](https://pnpm.io).

```sh
git clone https://github.com/jeratpapua/links.jeratpapua.org.git
cd links.jeratpapua.org
pnpm install
pnpm dev
```

Then open [http://localhost:4321](http://localhost:4321).

## Commands

| Command | Action |
| --- | --- |
| `pnpm dev` | Start the local development server |
| `pnpm build` | Check types and build the site to `dist/` |
| `pnpm preview` | Preview the built site locally |

## Customization

| To change | Edit |
| --- | --- |
| Links and contacts | `src/data/links.ts` |
| Name, description and address | `src/data/site.ts` |
| Cover photo and logo | `src/assets/` |
| Favicons and share preview | `public/assets/` |
| Site URL and font | `astro.config.mjs` |
| Cloudflare settings | `wrangler.jsonc` |

## Deployment

Cloudflare builds and deploys the site on every push to `master`.

## License

The code is available under the [MIT License](LICENSE).
