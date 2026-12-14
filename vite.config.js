// =====================================================
// SHOPZONE - DAY 15
// VITE CONFIGURATION
// =====================================================

import { defineConfig } from "vite";
import path from "path";

export default defineConfig({
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "."),
            "@api": path.resolve(__dirname, "./api.js"),
            "@config": path.resolve(__dirname, "./config.js")
        }
    },

    build: {
        target: "es2020",
        minify: "esbuild",
        sourcemap: false,

        rollupOptions: {
            output: {
                assetFileNames:
                    "assets/[name]-[hash][extname]",

                chunkFileNames:
                    "assets/[name]-[hash].js",

                entryFileNames:
                    "assets/[name]-[hash].js"
            }
        },

        chunkSizeWarningLimit: 1000
    },

    server: {
        port: 5173,
        strictPort: false
    }
});