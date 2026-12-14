import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

/**
 * 本番ビルドだけに入れる CSP（meta）。開発サーバーは即時反映のためインラインのスクリプトを使うので入れない。
 * meta では frame-ancestors などが効かないため、配信時はヘッダーでも送る（docs/deploy-security.md）。
 */
export const BUILD_CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join("; ");

function buildCsp(): Plugin {
  return {
    name: "fukalabo-build-csp",
    apply: "build",
    transformIndexHtml(html) {
      return html.replace(
        "<meta charset=\"UTF-8\" />",
        `<meta charset="UTF-8" />\n    <meta http-equiv="Content-Security-Policy" content="${BUILD_CSP}" />\n    <meta name="referrer" content="no-referrer" />`,
      );
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [react(), buildCsp()],
  server: { host: "127.0.0.1", port: 5173, strictPort: true },
  preview: { host: "127.0.0.1", port: 4173, strictPort: true },
});
