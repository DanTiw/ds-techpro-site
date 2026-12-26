import type { NextConfig } from "next";

// Static export: `npm run build` writes plain HTML/CSS/JS to ./out
const config: NextConfig = { output: "export", trailingSlash: true };

export default config;
