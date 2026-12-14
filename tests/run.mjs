// tests/*.test.ts(x) を esbuild でまとめて node:test で動かす（追加の依存なし）。
import { build } from "esbuild";
import { readdirSync, readFileSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const root = resolve(import.meta.dirname, "..");
const outdir = join(root, ".tmp-tests");
mkdirSync(outdir, { recursive: true });
const entries = readdirSync(join(root, "tests")).filter((n) => /\.test\.tsx?$/.test(n)).map((n) => join(root, "tests", n));

const rawPlugin = {
  name: "raw",
  setup(b) {
    b.onResolve({ filter: /\?raw$/ }, (args) => ({ path: resolve(args.resolveDir, args.path.replace(/\?raw$/, "")), namespace: "raw" }));
    b.onLoad({ filter: /.*/, namespace: "raw" }, (args) => ({ contents: readFileSync(args.path, "utf8"), loader: "text" }));
  },
};

await build({
  entryPoints: entries,
  outdir,
  bundle: true,
  platform: "node",
  format: "esm",
  jsx: "automatic",
  target: "node22",
  outExtension: { ".js": ".mjs" },
  plugins: [rawPlugin],
  logLevel: "warning",
  banner: { js: "import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url);" },
});

const files = readdirSync(outdir).filter((n) => n.endsWith(".test.mjs")).map((n) => join(outdir, n));
const result = spawnSync(process.execPath, ["--test", "--test-reporter=spec", ...files], { stdio: "inherit", cwd: root });
process.exit(result.status ?? 1);
