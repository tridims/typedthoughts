// @ts-check

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

import expressiveCode from "astro-expressive-code";

// https://astro.build/config
export default defineConfig({
    vite: {
        plugins: [tailwindcss()],
    },
    site: "https://dimastri.com",
    trailingSlash: "always",
    integrations: [expressiveCode({
        themes: ['dracula', 'solarized-dark']
    }), mdx(), sitemap()],
    prefetch: {
        prefetchAll: false,
        defaultStrategy: 'hover'
    }
});