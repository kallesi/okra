import { defineConfig } from "vite";
import { readdirSync } from "node:fs";

export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: { index: "index.html", sw: "sw.ts" },
      output: {
        entryFileNames: (chunk) =>
          chunk.name === "sw" ? "sw.js" : "assets/[name]-[hash].js",
      },
    },
  },
  plugins: [
    {
      name: "okra-offline-assets",
      enforce: "post",
      generateBundle(_, bundle) {
        const worker = bundle["sw.js"];
        if (worker.type !== "chunk") this.error("Missing offline worker");
        const paths = [
          "./",
          "index.html",
          ...readdirSync("public").filter((p) => !p.startsWith(".")),
          ...Object.keys(bundle).filter((p) => p.startsWith("assets/")),
        ];
        worker.code = worker.code.replace(
          /["']__OKRA_FILES__["']/,
          JSON.stringify(paths),
        );
      },
    },
  ],
});
