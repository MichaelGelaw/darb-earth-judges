import { build } from "esbuild";
await build({
  entryPoints: ["src/main.js"],
  external: ["/inter.woff2", "/manrope.woff2", "/mark.svg"],
  bundle: true,
  outfile: "static/bundle.js",
  minify: true,
  loader: { ".png": "dataurl" },
  legalComments: "eof",
});
