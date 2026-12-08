import { cpSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/* Photos and the CV live in the top-level images/ and cv/ folders so they are easy
   to find and replace. The dev server already serves them; this copies them into
   the build. (images/projects holds old pictures from the previous site and is skipped.) */
function copyContentFolders(): Plugin {
  return {
    name: "copy-content-folders",
    apply: "build",
    closeBundle() {
      for (const dir of ["images", "cv"]) {
        const from = resolve(import.meta.dirname, dir);
        if (existsSync(from)) {
          cpSync(from, resolve(import.meta.dirname, "dist", dir), {
            recursive: true,
            // images/projects: old pictures; profile.jpg: source of profile.webp, not used by the site.
            filter: (src) => !src.includes(`${dir === "images" ? "images" : "x"}/projects`) && !src.endsWith("profile.jpg"),
          });
        }
      }
    },
  };
}

// The site is served from the domain root (omer123tt.github.io), so absolute
// paths work on every page, including /research/... and /cv/.
export default defineConfig({
  base: "/",
  // The manifest tells the prerender script which chunks each page needs, to preload them.
  build: { manifest: true },
  plugins: [react(), tailwindcss(), copyContentFolders()],
});
