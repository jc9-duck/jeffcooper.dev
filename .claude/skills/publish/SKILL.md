---
name: publish
description: Publish a finished post to jeffcooper.dev. Takes pasted text or a file path (optionally with a source URL for reposts), writes src/posts/<slug>.md with frontmatter, commits, and pushes so the site deploys.
---

# Publish a post

Input: the post body (pasted or a file path), plus optionally a title, date, and original URL.

1. Determine `title` (ask only if it can't be inferred), `date` (default today, YYYY-MM-DD), and a kebab-case slug from the title.
2. If the post was first published elsewhere, set `canonical_url` to that URL and `source` to `medium` or `linkedin`. Original posts omit both.
3. Write `src/posts/<slug>.md`:
   ```
   ---
   title: <title>
   date: <YYYY-MM-DD>
   canonical_url: <url>   # reposts only
   source: <medium|linkedin>  # reposts only
   ---
   <body as markdown>
   ```
   Keep the body as the author wrote it. Don't rewrite content. Convert any HTML to markdown.
4. Run `npm run build` to confirm it builds. Fix frontmatter problems if it fails.
5. `git add src/posts/<slug>.md && git commit -m "post: <title>" && git push`.
6. Report the expected URL: https://jeffcooper.dev/posts/<slug>/ (live in about a minute).
