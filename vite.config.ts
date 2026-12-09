import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  esbuild: {
    tsconfigRaw: {
      compilerOptions: {
        target: "ES2022",
        jsx: "react-jsx",
        useDefineForClassFields: true,
      },
    },
  },
  optimizeDeps: {
    noDiscovery: true,
    include: ["react", "react-dom/client", "lucide-react"],
    esbuildOptions: {
      absWorkingDir: process.cwd(),
      tsconfigRaw: {
        compilerOptions: {
          target: "ES2022",
          jsx: "react-jsx",
        },
      },
    },
  },
});
