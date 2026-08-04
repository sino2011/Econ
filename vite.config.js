import { defineConfig } from "vite";
import vue from "@vitejs.plugin-vue";

export default defineConfig({
  plugins: [vue()],
  base: "/Econ/", // 👈 Replace with your actual repo name
});
