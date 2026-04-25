// Apos tsc gerar dist/esm e dist/cjs, escreve um package.json minimal
// em cada subpasta indicando o "type" correto. Isso garante que Node
// trate cada subpasta corretamente independente do package.json raiz.
//
// Tambem reescreve referencias a "./X.js" dentro do CJS bundle em alguns
// edge cases - mas tsc com module=CommonJS ja faz require() corretamente.

const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const esmDir = path.join(root, "dist", "esm");
const cjsDir = path.join(root, "dist", "cjs");

if (!fs.existsSync(esmDir) || !fs.existsSync(cjsDir)) {
  console.error("dist/esm ou dist/cjs nao encontrado. Rode build:esm e build:cjs primeiro.");
  process.exit(1);
}

fs.writeFileSync(
  path.join(esmDir, "package.json"),
  JSON.stringify({ type: "module" }, null, 2),
);
fs.writeFileSync(
  path.join(cjsDir, "package.json"),
  JSON.stringify({ type: "commonjs" }, null, 2),
);

console.log("fixup-cjs: package.json ESM e CJS gravados em dist/");
