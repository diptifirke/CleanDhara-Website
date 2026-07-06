# GUIDE.md — Learn How This Project Works (From Zero to Confident)

By the end, you will:
- Understand what technologies power this site.
- Know the project’s structure and how pages are built.
- Make your own changes (like adding pages, images, and buttons).

---

## 1) What This Project Is

This is a modern website built with:
- Next.js (a framework for building websites and apps)
- React (lets you build UI using reusable components)
- TypeScript (like JavaScript with extra safety)
- Tailwind CSS (predefined design classes to style things quickly)
- Radix UI and a custom Button component (accessible, polished UI pieces)
- lucide-react (icon library)
- Vercel Analytics (tracks basic traffic)

The site has:
- A shared header with a logo and slogans
- A navigation bar (Home, Mission & Vision, Activities, Quiz, QR)
- A rotating banner image (a simple carousel)
- Pages showing text, images, and videos

You will see words like “component”, “route”, “layout”, “client component”. We’ll explain them all.

---

## 2) High-Level Architecture (How Things Fit Together)

- Browser (what you see) loads pages from a server.
- Next.js organizes these pages in folders under app/ (each folder = a page route).
- Each page is a React component (a function that returns HTML-like code called JSX).
- One special file, layout.tsx, wraps all pages—this is where the shared header and navigation live.
- Tailwind CSS classes style everything (like text size, colors, spacing).
- The “public” folder holds images and videos you can use via /path URLs (example: /logo.jpg).
- Some components need the browser (like buttons that change slides), so they start with "use client" at the top of the file.

Think of it like this:
- layout.tsx = your “frame” (logo, header, nav, hero banner)
- app/page.tsx = homepage content
- app/mission-vision/page.tsx = Mission & Vision content
- app/activities/page.tsx = Photos + Videos page
- components/ui/button.tsx = A reusable Button style (used in the nav)

---

## 3) Project Structure (Folder Overview)

Your project likely looks like this (simplified):

- app/
    - layout.tsx → Wraps all pages; contains the header, nav, and rotating banner (carousel)
    - page.tsx → Home page
    - mission-vision/
        - page.tsx → “Mission & Vision” page
    - activities/
        - page.tsx → “Activities” (photo + video gallery)
    - qr/ (optional, if present)
        - page.tsx → QR page
- components/
    - ui/
        - button.tsx → Reusable Button component used in navigation
- public/
    - logo.jpg
    - flash/flash-1.jpg … flash-5.jpg → Banner images for the carousel
    - mission-vision.jpeg → An image shown on Mission & Vision page
    - activities/
        - images/activity-1.jpg … activity-8.jpg → Gallery images
        - videos/video-1.mp4 … video-5.mp4 → Gallery videos
- styles or root
    - app/globals.css or globals.css → Global CSS (Tailwind base)
- package.json → Lists libraries & scripts
- tsconfig.json → TypeScript config
- postcss.config.js → CSS build config
- tailwind.config.js (or Tailwind v4 setup in package) → Tailwind setup
- README.md (optional)
- GUIDE.md (this file)

The key idea:
- app/ defines routes and pages.
- public/ contains files served directly at /some-file-path.
- components/ holds reusable UI building blocks.

---

## 4) Technologies Used (What and Why)

- Next.js 15: Simplifies building fast, SEO-friendly sites; organizes routes via folders in app/.
- React 18: UI built as components—small, reusable pieces.
- TypeScript: Helps catch mistakes early and improves code reliability.
- Tailwind CSS v4: Style using utility class names like “text-2xl”, “bg-white”, “p-4”.
- Radix UI + custom Button: Accessible, styled components for consistent UI.
- lucide-react: Vector icons (e.g., Instagram logo).
- Vercel Analytics: Simple page analytics.
- pnpm: Fast package manager to install and manage libraries.

You don’t need to “master” these right away. You can learn by doing: run the project, make tiny edits, refresh, and observe.

---

## 6) Understanding Pages and Layout (The “App Router”)

- app/layout.tsx is the “shell” around all pages. It:
    - Loads fonts and analytics
    - Renders the header (logo + slogans)
    - Renders navigation buttons
    - Shows a rotating banner image (a simple “carousel”)
    - Renders the current page’s content via {children}

- app/page.tsx is the homepage. It shows:
    - A title (“Report”)
    - Several paragraphs
    - An Instagram icon + link

- app/mission-vision/page.tsx shows:
    - A title (“Mission & Vision”)
    - An image
    - A long, formatted write-up

- app/activities/page.tsx shows:
    - A “Photo Gallery” grid of images
    - A “Video Gallery” grid of videos

“use client” at the top of some files tells Next.js this component runs in the browser (needed for things like state changes and event handlers).

---

## 7) Styling with Tailwind CSS (No CSS Needed to Start)

Tailwind CSS lets you style elements by adding className strings. Examples:
- text-4xl → big text
- font-bold → bold text
- bg-white → white background
- p-4 → padding 1rem
- grid grid-cols-1 md:grid-cols-2 → grid that becomes 2 columns on medium screens
- rounded-lg → rounded corners
- object-cover → ensure images cover their box without distortion
- h-48 → fixed height

You don’t need to write CSS files to start. Use Tailwind’s class names directly on elements.

---

## 8) Images and Videos (From the public/ Folder)

Any file placed in public/ is available on the site at the same path. For example:
- public/logo.jpg → accessible as /logo.jpg
- public/activities/images/activity-1.jpg → accessible as /activities/images/activity-1.jpg

That’s why image tags in the code use paths that start with a slash (/).

To add new images:
1) Put your files in public/ (e.g., public/my-folder/pic.jpg).
2) Refer to them via /my-folder/pic.jpg.

To add new videos, do the same (e.g., public/videos/video.mp4, use /videos/video.mp4 in a video tag).

---

## 9) The Navigation (Top Menu)

The nav uses a Button component to create clickable items. Each button either:
- Changes window.location.href to go to an internal page (like /mission-vision)
- Opens an external link in a new tab (like the “Quiz” link)

You can add more buttons to go to new pages you create.

Tip (for later improvement): Next.js has a Link component for navigation, which is usually preferred—once you’re comfortable, you can switch to that for smoother client-side transitions.

---

## 10) The Rotating Banner (Carousel) Explained Simply

In layout.tsx:
- There’s a list of image paths (e.g., /flash/flash-1.jpg … /flash-5.jpg).
- The page remembers which image to show now (currentSlide).
- Every few seconds, it changes to the next image (using setInterval inside useEffect).
- There are left and right arrow buttons to change slides manually.

This is a simple example of “state” in React: the UI changes over time because a variable changes.

---

## 11) Final Words

You can absolutely learn this step by step.

You’ve got this!
