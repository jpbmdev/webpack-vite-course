import path from "path";

import { defineConfig } from "vite";

export default defineConfig({
  //mode
  //root:process.cwd(),
  base: "./", //Allow relative imports in the bundled code
  //publicDir: 'public', // false to disable; ./ -> vite root
  build: {
    minify: "esbuild",
    emptyOutDir: true,
    //cssCodeSplit: false, //Put all css in one file
    assetsInlineLimit: 0,
    //outDir: dist, // ./ -> vite root

    assetsDir: "myAssets", // relative to outDir
    rollupOptions: {
      input: {
        main: "./index.html",
      },
      output: {
        entryFileNames: "[name].[hash].[format].ini.js",
        chunkFileNames: "[name].[hash].[format].chunk.js",
        assetFileNames: "[name].[hash].asset.[ext]",
      },
    },
  },
});
