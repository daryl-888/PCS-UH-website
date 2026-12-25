import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  {
    // three.js objects are mutable by design: React Three Fiber animates by
    // writing to the camera, scene and refs inside useFrame.
    files: ["components/GpuModel.tsx"],
    rules: { "react-hooks/immutability": "off" },
  },
  // server.js is a CommonJS entry point copied verbatim into the Azure deploy.
  globalIgnores([".next/**", ".claude/**", "next-env.d.ts", "server.js"]),
]);
