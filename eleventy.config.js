import rss from "@11ty/eleventy-plugin-rss";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(rss);
  eleventyConfig.addPassthroughCopy({ "src/css": "css", "src/img": "img", "src/CNAME": "CNAME" });
  eleventyConfig.addCollection("posts", (api) => {
    const posts = api.getFilteredByGlob("src/posts/*.md").sort((a, b) => b.date - a.date);
    // Every post needs a one-sentence summary (see .claude/skills/publish).
    const missing = posts.filter((p) => !p.data.summary).map((p) => p.inputPath);
    if (missing.length) throw new Error(`Posts missing a summary: ${missing.join(", ")}`);
    return posts;
  });
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  // Links inside a post open in a new tab so readers keep their place.
  eleventyConfig.addTransform("newTabLinks", function (content) {
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    const newTab = (html, re) => html.replace(re,
      '<a $1 target="_blank" rel="noopener noreferrer">');
    // Posts: every link. Other pages: external links only.
    if (/<article/.test(content))
      return content.replace(/<article[\s\S]*?<\/article>/, (a) =>
        newTab(a, /<a\s+(?![^>]*\btarget=)([^>]*\bhref=[^>]*)>/g));
    return content.replace(/<main[\s\S]*?<\/main>/, (m) =>
      newTab(m, /<a\s+(?![^>]*\btarget=)([^>]*\bhref="https?:[^>]*)>/g));
  });
  eleventyConfig.addFilter("year", (d) => new Date(d).getUTCFullYear());
  eleventyConfig.addFilter("tagList", (cols) =>
    Object.entries(cols).filter(([k]) => !["all", "posts"].includes(k))
      .map(([name, items]) => ({ name, count: items.length }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name)));
  eleventyConfig.addFilter("featured", (arr) =>
    arr.filter((p) => p.data.featured).sort((a, b) => a.data.featured - b.data.featured));
  eleventyConfig.addFilter("head", (arr, n) => arr.slice(0, n));
  return { dir: { input: "src", output: "_site" } };
}
