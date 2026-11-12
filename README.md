# native-state-react documentation

Documentation site for [`native-state-react`](https://www.npmjs.com/package/native-state-react), built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build).

## Deployment

The site is configured for GitHub Pages at <https://sarath263.github.io/native-state-react/>. The `Publish documentation` workflow builds and deploys the site when changes are pushed to `main`. In the repository settings, enable **Pages → Build and deployment → GitHub Actions**.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Astro, usually `http://localhost:4321`.

## Build

```sh
npm run build
npm run preview
```

Pages live in `src/content/docs/`. Update navigation and site metadata in `astro.config.mjs`.

## SEO and IndexNow

The production build generates a sitemap index at `/native-state-react/sitemap-index.xml`; `public/robots.txt` points crawlers to it. Because this is a GitHub Pages project site, that file is served at `/native-state-react/robots.txt`, while crawlers conventionally look for `robots.txt` at the host root. If you manage `sarath263.github.io`, add `Allow: /native-state-react/` and the sitemap URL to the root site’s `robots.txt` as well. Starlight adds canonical URLs, page descriptions, Open Graph basics, and Twitter card metadata. The site also includes a shared social preview image.

To enable automatic IndexNow notifications after each successful deployment:

1. Generate a key with `node -e "console.log(require('node:crypto').randomBytes(16).toString('hex'))"`.
2. Add it as the repository Actions secret `INDEXNOW_KEY` in **Settings → Secrets and variables → Actions**.
3. Push a change to `main`, or run **Publish documentation** from the Actions tab.

The workflow publishes the matching verification file under the site’s base path and submits the URLs in the deployed sitemap. IndexNow confirms receipt, not guaranteed indexing. To submit manually after deployment, set `INDEXNOW_KEY`, run `npm run indexnow:write-key`, rebuild and deploy, then run `npm run indexnow:submit`.
