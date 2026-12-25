# Tanmay Ubhare · Portfolio

A vertically scrolling Next.js App Router portfolio built with strict TypeScript, React, Tailwind CSS, Three.js, React Three Fiber, Drei, GSAP, ScrollTrigger and Lenis. The HTML is statically generated. The WebGL layer loads independently. A small server endpoint saves contact form messages. ChatGPT Sites uses a private D1 database and the local server uses SQLite. No email credentials are required.

## Start locally

Use Node.js 22.13+ or 24 LTS and npm. From the folder containing package.json, run

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To change the port, run `npm run dev -- --port 3100`. The small dev wrapper also translates managed preview flags for Next.js.

## Replace sample information before sharing publicly

| File | What to change |
| --- | --- |
| [src/data/profile.ts](src/data/profile.ts) | Set the email, social URLs, biography, education, skills and résumé URL. The example.com placeholder is hidden. Configure a real public address if you also want a mail link and copy button. |
| [src/data/profile.ts](src/data/profile.ts) | Replace the Yellow Cube and Advocate Diary sample entries in `experience`. Supply actual dates, roles, a short description and technologies. Remove `sample: true` after checking the copy. Use `visible: false` to hide an entry. |
| [src/data/projects.ts](src/data/projects.ts) | Replace the illustrative text and technology lists for Jewellery AI, Advocate Diary and Smart Classroom. Add real project links, then remove `sample: true`. |
| [src/app/resume/page.tsx](src/app/resume/page.tsx) | The built-in printable résumé reads the same data and omits sample entries. To use an existing PDF, put it in `public/resume/` and change `profile.resume` to its root-relative URL. |

Sample project pages ask search engines to skip indexing and are omitted from the sitemap. Their previews are visible on the home page. All covers are original abstract artwork. None depict a product screen.

## Projects and assets

Add an object to `catalogue` in [projects.ts](src/data/projects.ts) using the exported `Project` interface. Use a unique lower-case, hyphenated slug, a title and `visible: true`. Order in this array controls both the showcase and the next-project links. Rebuild to generate the new route under `/projects/[slug]/`.

```ts
{
  slug: "project-name",
  title: "Project name",
  visible: true,
  sample: true,
  type: "Web application",
  overview: "Write a short overview.",
  technologies: ["TypeScript"],
  cover: "/projects/project-name.webp",
  coverAlt: "Describe what the image shows",
}
```

Add optional `problem`, `contribution`, `architecture`, `features`, `challenges`, `learnings`, `repository`, `demo` and `screenshots` fields as needed. Each screenshot is an object with `src` and `alt`. Missing fields do not produce empty sections or dead links. Store optimised, preferably 8∶5 WebP covers in `public/projects/`. Use a leading slash in the source path and omit `public`.

## Visual controls

- [globals.css](src/app/globals.css) defines colour, spacing, typography, mobile placement, focus, printing and reduced motion. The self-hosted fonts come from Fontsource packages.
- [scene.ts](src/lib/scene.ts) defines a row for each section in `anchors`. The numbers control horizontal and vertical position as viewport fractions, camera distance, stack Y and Z rotations in radians, dive depth, light, stack opacity and camera field of view in degrees.
- [Scene.tsx](src/components/three/Scene.tsx) coordinates camera movement, section interpolation, material uniforms, the pointer, ripple origin, suspended particles and quality adjustment. [sculpture.ts](src/components/three/sculpture.ts) defines the beveled glass plates and vertical separation. Keep the first three skills in the same order as the layers. [Interactions.tsx](src/components/Interactions.tsx) links each layer to its skills entry and [Passage.tsx](src/components/Passage.tsx) animates the project cover between routes.
- [water.ts](src/shaders/water.ts) controls the wave layers, normals, attenuation, rays, caustics and grain. The RGB channels of `public/scene/spectrum.webp` encode periodic slope X, slope Y and height. Keep this data texture lossless. [glass.ts](src/shaders/glass.ts) handles reflection, refraction and dispersion. Tune the refractive index through `optics.ior` in scene.ts. [particles.ts](src/shaders/particles.ts) controls particle drift and opacity.
- [Motion.tsx](src/components/Motion.tsx) synchronises smooth scrolling and GSAP. Keep the camera anchors and document section IDs in the same order.
- For major geometry changes, replace `public/scene/stack.webp` and `portrait.webp` with matching desktop and portrait renders. These files provide the initial frame, reduced-motion presentation and WebGL fallback.

## Build and verify

```sh
npm run lint
npm run typecheck
npm run build
npm test
npm start
```

The production build generates `out/`. The tests use Playwright Core with an existing Chromium installation. Set `CHROME_BIN` to the full Chromium or Chrome executable path if it differs from `/usr/bin/chromium`. The suite loads the exported files from disk through an isolated request handler. Set `CAPTURES` to a folder to save the screenshots. Software WebGL can take several minutes.

Check `/?quality=high`, `/?quality=medium`, `/?quality=low` and `/?quality=fallback` to compare modes. Reduced motion takes precedence and shows the still frame. The `levels` settings adjust geometry detail, particle count, pixel ratio, antialiasing and shader complexity. Frame timing adjusts pixel ratio while the page is visible. Test on actual target hardware before making frame-rate claims.

## Receiving contact messages

The form posts to `/api/contact`. The server validates the name, reply address and message, rate limits repeated submissions and uses a unique request ID to prevent duplicate records on retries. A success appears only after a confirmed save. No messages are sent to email or third parties.

- **On ChatGPT Sites**, ask ChatGPT to show the latest submissions from the portfolio’s `contact_messages` table. The server has no public read route. The site is private until you decide to share it.
- **During local development or when using npm start**, submissions go into `.local/contact.sqlite`. The file stays out of Git. Open it in a SQLite viewer to see local messages.
- **On other hosting**, provide an equivalent endpoint or set `NEXT_PUBLIC_CONTACT_ENDPOINT` before building. It must accept JSON fields `name`, `email`, `message`, `website` (empty spam trap) and `id`, and return a successful HTTP response with `{"ok":true}` after persistence. The static export alone cannot receive messages.

For Sites, run `npm run package:site` after the production build. The script creates a Worker in `dist/server/index.js` with the exported assets and includes the ordered migrations from `drizzle/`. The Sites project manifest is specific to each account and is excluded from this repository. The contact binding is named `DB`. Run `node scripts/check-site.mjs` to check the resulting Worker against a temporary in-memory database.

## Deployment

### Cloudflare Workers

In Workers Builds, use `npm run build` as the build command and `npx wrangler deploy` as the deploy command. Run both from the directory with `package.json` and `wrangler.jsonc`. The config targets the `portfolio` Worker and serves the Next.js export from `out/`. Set `NEXT_PUBLIC_SITE_URL` in the build environment to the deployed origin without a trailing slash.

The contact form uses the D1 binding `DB`. From an authenticated Wrangler session in the same Cloudflare account, run `npx wrangler d1 create portfolio-contact` if the database does not exist, then run `npx wrangler d1 migrations apply DB --remote`. If the Worker already has a contact database, use its actual `database_name` and `database_id` in `wrangler.jsonc` before deploying or applying migrations.

### Other hosts

For Vercel, import this folder as a Next.js project, use `npm ci` and `npm run build`, and keep static export enabled. Supply a form endpoint as described above. Configure `NEXT_PUBLIC_SITE_URL` to the production origin without a trailing slash before building. The sitemap, robots file, structured data and social metadata use this origin. On Vercel the production domain is also detected automatically. The local default is http://localhost:3000.

For another static host, upload the contents of `out/` to the web root. Serve each directory’s index.html and preserve the `_next` directory. No Node.js runtime is needed on the host.

## Content references

- [AI Chatbot source](https://github.com/Tanmay-Ubhare/Chatbot)
- [Innovality IT contact page](https://github.com/Innovality-IT-Private-Limited/Innovality-IT/commit/86fc6d185b1150f899d4adc8ad5b609b61e04e3f) and [solutions update](https://github.com/Innovality-IT-Private-Limited/Innovality-IT/commit/d629692826abbd65818454d5e86bfb2b6c76b0f0)
- [Mass AI Atlas #62](https://github.com/holzerjm/mass-ai-atlas/pull/62)
- [Playlist Archiver for Spotify #28](https://github.com/caret-collective/Playlist-Archiver-for-Spotify/pull/28)

The linked repositories are references only. The experience date for Innovality IT reflects the documented contributions and does not imply an employment period.
