import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base so a future GitHub Pages deploy works from either
// a user site (username.github.io) or a project site (username.github.io/repo).
export default defineConfig({
  plugins: [react()],
  base: "./",
});
