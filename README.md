# AccessMap Blog

A simple blog website with the same design language as [accessmap.az](https://accessmap.az), built with **Next.js**, **Nextra**, and markdown-based posts.

## Features

- **AccessMap-inspired design** – Navy, teal, and clean typography (Inter font)
- **Nextra blog theme** – Markdown/MDX posts with frontmatter (title, date, tags, author, description)
- **Homepage** – Hero section, stats, mission, and blog CTA
- **Blog index** – `/posts` with post cards and tag filters
- **Tag pages** – `/tags/[tag]` for filtered posts
- **RSS** – `/rss.xml` for feed readers
- **Dark mode** – Theme switch supported via Nextra

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Run the dev server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

3. **Build for production**

   ```bash
   npm run build
   npm start
   ```

## Adding a New Post

Create a new folder under `app/posts/` with a `page.mdx` file:

```
app/posts/your-post-slug/
  page.mdx
```

Example `page.mdx`:

```mdx
---
title: Your Post Title
date: 2025-02-16
description: A short summary for previews and RSS.
tags: [accessibility, updates]
author: Your Name
---

Your content in **Markdown** or MDX here...
```

Use `draft: true` in frontmatter to hide a post from the list (see `_meta.global.js`).

## Project Structure

- `app/layout.jsx` – Root layout (Nextra theme + AccessMap styling)
- `app/page.jsx` – Homepage (hero, stats, mission, blog CTA)
- `app/globals.css` – AccessMap color and typography overrides
- `app/posts/` – Blog list page and post folders (each with `page.mdx`)
- `app/posts/get-posts.js` – Fetches and sorts posts for list/tags/RSS
- `app/tags/[tag]/page.jsx` – Tag filter page
- `app/rss.xml/route.js` – RSS feed
- `mdx-components.jsx` – MDX component overrides (optional)

## Customization

- **Colors** – Edit CSS variables in `app/globals.css` (`--accessmap-navy`, `--accessmap-teal`, etc.).
- **Site title / meta** – Update `metadata` in `app/layout.jsx`.
- **RSS** – Set `siteUrl` in `app/rss.xml/route.js`.
