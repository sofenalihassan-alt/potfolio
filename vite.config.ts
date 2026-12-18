import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import paths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

const vercel = process.env["VERCEL"] === "1";
const emailDraft =
  vercel && !(process.env["SUPABASE_URL"] && process.env["SUPABASE_PUBLISHABLE_KEY"]);

export default defineConfig({
  define: { "import.meta.env.VITE_EMAIL_DRAFT": JSON.stringify(emailDraft) },
  server: { port: 8080 },
  plugins: [
    paths(),
    tailwind(),
    tanstackStart({ server: { entry: "server" } }),
    react(),
    nitro({ preset: vercel ? "vercel" : "node-server" }),
  ],
});
