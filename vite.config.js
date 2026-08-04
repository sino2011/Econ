import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue"; // ✅ Fixed: changed dot to slash

export default defineConfig({
  plugins: [vue()],
  base: "/Econ/",
});
