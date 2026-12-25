# Tanmay Ubhare · Portfolio

A vertically scrolling Next.js App Router portfolio built with strict TypeScript, React, Tailwind CSS, Three.js, React Three Fiber, Drei, GSAP, ScrollTrigger and Lenis. The HTML is statically generated. The WebGL layer loads independently. A small server endpoint saves contact form messages. ChatGPT Sites uses a private D1 database and the local server uses SQLite. No email credentials are required.

## Start locally

Use Node.js 22.13+ or 24 LTS and npm. From the folder containing package.json, run

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To change the port, run `npm run dev -- --port 3100`. The small dev wrapper also translates managed preview flags for Next.js.

## Content and assets

Edit [profile.ts](src/data/profile.ts) for biography, skills, experience, contact links and open-source work. The [résumé page](src/app/resume/page.tsx) uses the same profile and industry dates. Keep its academic details, phone number and project summaries in sync with [the downloadable PDF](public/resume/tanmay-ubhare.pdf). Both are public when deployed.

Add entries to the catalogue in [projects.ts](src/data/projects.ts) using the Project interface. Use unique lowercase hyphenated slugs and 8∶5 WebP covers in public/projects/. The visible entries determine the homepage order, static detail routes, next-project links and sitemap. Use the architecture array for ordered workflow steps and the planned flag for proposed features. Omit unavailable links.

The six project covers are conceptual illustrations generated with the built-in image generator, exported as WebP files in `public/projects/`. The prompts combine the shared direction below with the subject for each filename.

> Landscape 16:10 editorial cover for a developer's portfolio. A cinematic, high-end conceptual still life in a physical dark midnight navy studio, luminous blue caustic reflections and fine cyan edge lighting, rich inky shadows. Beautiful tactile materials, crisp realistic details, strong single silhouette, considered camera angle. Compose the hero in the middle 65% with breathing room for cropping, fill the frame with the environment. No readable text, no lettering, no logos, no UI or screen mockups, no watermark, no people.

- `public/projects/ar-eliza.webp` — A thin ivory paper invoice gently curling as it travels through a sculptural clear glass scanning bar, suspended in space, elegant single turquoise laser line across the sheet. Minimal fine gray typographic ruling suggests an itemized bill and a small barcode. Below the scanning line the paper gradually dissolves into structured rows of glowing blue data particles. Three-quarter side view.
- `public/projects/chatbot.webp` — Two sculptural thick glass speech bubbles floating in conversation, each a rounded rectangular solid with one small tapered tail aimed in opposite directions, overlapping slightly in depth. Larger sapphire blue speech bubble at back left, smaller frosted luminous cyan one at front right containing three white circular typing dots. Stunning soft light refraction casting on the floor. Clean and restrained.
- `public/projects/jewellery.webp` — Extreme macro luxury fine jewellery campaign. A single elegant polished warm gold ring with a huge oval faceted deep teal gemstone in fine prongs and small diamonds along the band, balancing tilted on a wet reflective dark surface. Razor-sharp facets reflecting a turquoise strip light. A precise rectangular outline of cool light falls across the surface like a photography lightbox. Exquisite product photography.
- `public/projects/advocate.webp` — A beautiful dark walnut and brass judge’s gavel resting diagonally on a closed navy leather-bound legal diary with fine gold leaf page edges, a narrow teal silk bookmark draping over the side. Behind it a small brass balance scale in soft bokeh. Three-quarter close view, subtly warm brass highlights against blue shadows, cinematic editorial legal photography.
- `public/projects/classroom.webp` — A macro photograph of a small single-board computer with a square camera module pointing towards the viewer, standing upright on a front desk in a softly blurred empty college classroom. Sharp black lens with blue reflections on the tiny exposed green circuit board, ribbon cable gently looping to the computer, precise metallic ports. Behind it receding rows of wooden student desks in soft blue morning window light. Hero is the camera, beautifully designed hardware editorial.
- `public/projects/innovality.webp` — An architectural photograph of two intersecting modern corporate office towers with dark blue curtain glass walls. Striking low-angle perspective looking up through an angular gap, facade detail and irregular warm illuminated office windows at dusk. The central sharp wedge of mirrored glass and exposed brushed aluminum reflects the cobalt sky, precise rhythmic grid like a website layout. Quiet, confident corporate editorial.

## Visual controls

- [globals.css](src/app/globals.css) defines colour, spacing, typography, mobile placement, focus, printing and reduced motion. The self-hosted fonts come from Fontsource packages.
- [scene.ts](src/lib/scene.ts) maps section anchors to virtual depths from 0 to 1,000 metres. The navigation scale and water shader interpolate between the same stops.
- [Scene.tsx](src/components/three/Scene.tsx) coordinates camera movement, section interpolation, material uniforms, the pointer, ripple origin, suspended particles and quality adjustment. [sculpture.ts](src/components/three/sculpture.ts) arranges the curved project prints in 3D. [Interactions.tsx](src/components/Interactions.tsx) provides touch, keyboard and fallback controls in catalogue order. Select the central artwork to open the workflow dialog or follow the title to its section. [Exhibit.tsx](src/components/Exhibit.tsx) contains the local interactive samples. [Passage.tsx](src/components/Passage.tsx) uses a same-document view transition to share visible artwork between routes. Reduced motion and unsupported browsers use direct navigation.
- [water.ts](src/shaders/water.ts) controls the wave layers, normals, attenuation, rays, caustics and grain. The RGB channels of `public/scene/spectrum.webp` encode periodic slope X, slope Y and height. Keep this data texture lossless. [glass.ts](src/shaders/glass.ts) shades the gallery prints and their glass edges. [particles.ts](src/shaders/particles.ts) controls suspended particles, deep bioluminescence and bubbles during the return to the surface. [shoal.ts](src/shaders/shoal.ts) animates the school of fish near the surface.
- [Motion.tsx](src/components/Motion.tsx) synchronises smooth scrolling and GSAP. Keep the camera anchors and document section IDs in the same order.
- After changing the water shader, run `node scripts/render-water.mjs` with `CHROME_BIN` set to regenerate the desktop, tablet and phone backgrounds. The fallback gallery uses the project covers directly.
- The Webpack alias in `next.config.ts` scopes the Three.js Timer adapter to Fiber 9. Check whether Fiber still instantiates Clock before removing the adapter on upgrade.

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

The linked repositories are references only. The Innovality IT dates refer to the sponsored AR Eliza project.
