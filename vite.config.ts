import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Must match the GitHub repository name, since the site is served from <user>.github.io/<repo>/
const BASE = "recipes";

export default defineConfig({
    base: `/${BASE}/`,
    plugins: [react()],
    build: {
        sourcemap: true,
    },
});
