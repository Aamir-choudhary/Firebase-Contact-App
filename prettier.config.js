/** @type {import("prettier").Config & import("prettier-plugin-tailwindcss").PluginOptions} */
export default {
  plugins: ["prettier-plugin-tailwindcss"],

  // Tailwind v4 ke liye zaroori
  tailwindStylesheet: "./src/index.css",

  // Optional configs
  tailwindPreserveWhitespace: false,
  tailwindPreserveDuplicates: false,
  tailwindFunctions: ["clsx", "tw"],
  tailwindAttributes: ["myClassList"],
};
