module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/admin/config.yml");

  eleventyConfig.addGlobalData("currentYear", () => new Date().getFullYear());

  eleventyConfig.addFilter("nombreCategoria", function (slug) {
    const categorias = require("./src/_data/categorias.json");
    const found = categorias.find((c) => c.slug === slug);
    return found ? found.nombre : slug;
  });

  // The compiled CSS is produced by a separate `sass` process (see package.json).
  // Watch it explicitly so `eleventy --serve` live-reloads when it changes.
  eleventyConfig.addWatchTarget("src/assets/sass/style.css");

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
    },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
};
