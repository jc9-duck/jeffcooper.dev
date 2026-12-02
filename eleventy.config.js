import rss from "@11ty/eleventy-plugin-rss";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(rss);
  eleventyConfig.addPassthroughCopy({ "src/css": "css", "src/img": "img", "src/CNAME": "CNAME" });
  eleventyConfig.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/posts/*.md").sort((a, b) => b.date - a.date)
  );
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  // Links inside a post open in a new tab so readers keep their place.
  eleventyConfig.addTransform("newTabLinks", function (content) {
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    return content.replace(/<article[\s\S]*?<\/article>/, (article) =>
      article.replace(/<a\s+(?![^>]*\btarget=)([^>]*\bhref=[^>]*)>/g,
        '<a $1 target="_blank" rel="noopener noreferrer">')
    );
  });
  eleventyConfig.addFilter("yearsOld", (d) =>
    Math.floor((Date.now() - new Date(d)) / (365.25 * 24 * 3600 * 1000)));
  eleventyConfig.addFilter("head", (arr, n) => arr.slice(0, n));
  return { dir: { input: "src", output: "_site" } };
}
