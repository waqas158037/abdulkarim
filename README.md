# Abdul Karim — Portfolio

A one-page portfolio built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Motion (Framer Motion), and React Three Fiber.

## Run it

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # development server at http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run lint       # ESLint
```

## Where everything lives

```
src/
  content/              ← edit these, not the components
    site.ts             name, hero, about, contact details, nav, asset paths
    experience.ts       career timeline
    skills.ts           skill categories
    projects.ts         featured projects
    education.ts        education and certificates
  components/
    layout/             Navbar, Footer, Loader, SmoothScroll
    sections/           Hero, About, Experience, Skills, Projects, Education, Contact, Marquee
    ui/                 Logo (3D treatment), buttons, reveal animations, project card, brand icons
    three/              Hero WebGL scene and its loader/fallback
  app/                  layout, metadata, favicon, Open Graph image, sitemap, robots, manifest
public/
  images/               your portrait goes here
  brand/                your logo goes here
  projects/             project screenshots go here
```

## Add your portrait

1. Save your photo as `public/images/portrait.jpg` (a tall photo, ideally 1200×1500 or larger; keep the original file elsewhere).
2. In `src/content/site.ts`, set:

   ```ts
   portrait: { src: "/images/portrait.jpg", width: 1200, height: 1500, alt: "Portrait of Abdul Karim, Software Engineer" },
   ```

   Use your photo's real width and height so the layout doesn't shift. Next.js serves optimized AVIF/WebP versions automatically, and the photo is not filtered or altered.

## Add your logo

1. Save it as `public/brand/logo.svg` (or a transparent `logo.png`).
2. In `src/content/site.ts`, set `logo.src` to `"/brand/logo.svg"` and `width` / `height` to its real proportions.

The navbar and footer then show your logo with the 3D treatment: slow sway, pointer tilt, depth layers and a metallic sheen masked to the logo's own shape. The artwork itself isn't changed. With reduced motion turned on, the logo is static.

**Favicon:** `src/app/icon.tsx` draws an interim "AK" icon. To use your logo, delete `icon.tsx` and `apple-icon.tsx`, then add `src/app/icon.png` (512×512) and `src/app/apple-icon.png` (180×180).

## Add projects

Open `src/content/projects.ts`. The four entries marked `placeholder: true` show as "Project slot" cards. Replace them with real entries:

```ts
{
  id: "event-platform",
  title: "Event Management Platform",
  description: "One or two sentences on the problem and what you built.",
  tags: ["Blazor", ".NET Core", "Azure"],
  image: "/projects/event-platform.jpg",   // 16:10 screenshot in public/projects
  imageAlt: "Dashboard of the event platform",
  liveUrl: "https://…",                    // optional, hides the button if omitted
  repoUrl: "https://github.com/…",         // optional
  year: "2025",                            // optional
},
```

Delete the placeholder entries when your real projects are in, and the section intro text switches automatically.

## Update contact details

Everything is in `site.contact` in `src/content/site.ts`: email, phone (display and `+92…` form), WhatsApp link and LinkedIn. Every button and link reads from there.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com, choose **Add New → Project**, import the repository, and keep the detected Next.js defaults.
3. Add the environment variable `NEXT_PUBLIC_SITE_URL` with your final domain (for example `https://abdulkarim.dev`). It's used for canonical URLs, the sitemap and Open Graph previews.
4. Deploy. To use a custom domain, add it under **Project → Settings → Domains**.

## Motion and performance notes

- The hero's 3D scene loads after first paint, only on devices with WebGL, never when Data Saver is on, and stops rendering when off-screen. Without WebGL, a CSS light backdrop is shown instead.
- `prefers-reduced-motion` turns off smooth scrolling, the intro curtain, parallax, the logo sway, and 3D animation.
- Smooth scrolling (Lenis) is desktop-only, so touch devices keep native scrolling.
- There's no contact form. Contact goes through WhatsApp, email, phone and LinkedIn links, so nothing pretends to submit.
