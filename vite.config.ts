import { defineConfig } from "vite";

// base: "./" 로 두면 Netlify·GitHub Pages(하위 경로) 어디에 올려도 동작해요.
export default defineConfig({
  base: "./",
  build: { target: "es2017", outDir: "dist", assetsInlineLimit: 0 },
  test: { include: ["tests/unit/**/*.test.ts"], environment: "node", env: { VITE_EVENT: "off" } }
} as any);
