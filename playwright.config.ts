import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 300_000,
  workers: 3,
  reporter: [["list"]],
  use: { trace: "off" },
  webServer: [
    { command: "npx vite preview --port 4173 --strictPort", port: 4173, reuseExistingServer: true },
    { command: "npx vite preview --port 4174 --strictPort --outDir dist-server", port: 4174, reuseExistingServer: true }
  ],
  projects: [
    { name: "w360", use: { viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 } },
    { name: "w390", use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 } }
  ]
});
