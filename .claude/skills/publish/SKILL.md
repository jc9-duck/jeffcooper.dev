---
name: publish
description: Publish a finished post to jeffcooper.dev. Takes pasted text or a file path (optionally with a source URL for reposts), writes src/posts/<slug>.md with frontmatter, commits, and pushes so the site deploys.
---

# Publish a post

Input: the post body (pasted or a file path), plus optionally a title, date, original URL, and any images or PDFs.

0. **Scope check.** This site is for technology-connected writing (security, cloud, AI, and technology's intersection with geopolitics, ethics, and surveillance capitalism). Pure op-eds with no technology angle (e.g. tariffs, healthcare, wages, criminal justice) stay off the site. If a post looks out of scope, say so and ask before publishing. Borderline posts that tie to technology are fine.
1. Determine `title` (ask only if it can't be inferred), `date` (default today, YYYY-MM-DD), and a kebab-case slug from the title.
2. If the post was first published elsewhere, set `canonical_url` to that URL and `source` to `medium` or `linkedin`. Original posts omit both.
3. Write `src/posts/<slug>.md`:
   ```
   ---
   title: <title>
   date: <YYYY-MM-DD>
   tags: [<1-3 from the list below>]
   summary: "<one plain sentence; required for every post>"
   featured: <n>   # optional; only if the author wants it in Selected work. n = its position on the homepage list
   canonical_url: <url>   # reposts only
   source: <medium|linkedin>  # reposts only
   ---
   <body as markdown>
   ```
   Summary: every post needs a `summary:`, one plain sentence (under ~160 characters) saying what the post argues or explains, like "Why X happens and what to do about it." Draft it from the post, show it to the author with the title and tags, and use their edit if they give one. It appears under the title on the blog and tag pages and in link previews. Never publish without one.
   Tags: choose 1–3 from the existing set only: security, cloud, ai, architecture, blockchain, surveillance, technogeopolitical, learning. Don't invent new tags; if nothing fits, ask. Check `ls _site/tags` or the blog page for the current set.
   Keep the body as the author wrote it. Don't rewrite content. Convert any HTML to markdown.
4. Assets (images, PDFs, slide decks): copy each into `src/img/<slug>/` (kebab-case filenames) and reference as `/img/<slug>/<file>`.
   - Images: `![descriptive alt text](/img/<slug>/<file>)`. Downscale anything wider than ~1600px or over ~500 KB.
   - PDFs and decks: always add a link `[download the deck](/img/<slug>/<file>.pdf)`; optionally embed with `<embed src="/img/<slug>/<file>.pdf" type="application/pdf">`.
   - `.pptx`/`.key`: convert to PDF first; browsers can't render them.
   - Remote images (e.g. Medium CDN): download them into `src/img/<slug>/` and rewrite the URL so the site doesn't depend on the host.
   - Third-party embeds (YouTube, SlideShare, Google Slides): paste the `<iframe>` only if the author asks; prefer a link or a local copy.
   - Add the assets in the same commit as the post.
5. Run `npm run build` to confirm it builds. Fix frontmatter problems if it fails.
6. `git add src/posts/<slug>.md src/img/<slug> && git commit -m "post: <title>" && git push`.
7. Report the expected URL: https://jeffcooper.dev/posts/<slug>/ (live in about a minute).
