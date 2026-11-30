const name = "@opencloning/tg-oss-sequence-utils";
const version = "1.0.1";
const license = "MIT";
const repository = { "type": "git", "url": "git+https://github.com/OpenCloning/tg-oss.git" };
const type = "module";
const dependencies = { "@opencloning/tg-oss-range-utils": "workspace:*", "escape-string-regexp": "5.0.0", "jsondiffpatch": "^0.7.7", "lodash-es": "^4.17.21", "nanoid": "^5.1.16", "string-splice": "^1.3.0" };
const exports$1 = { ".": { "types": "./index.d.ts", "import": "./index.js", "require": "./index.cjs" } };
const scripts = { "build": "bun ../../tools/scripts/build.mjs", "lint": 'yarn run -T eslint "**/*.{ts,tsx,js,jsx}" package.json --max-warnings=0', "test": "cd ../.. && bun test packages/sequence-utils" };
const _package = {
  name,
  version,
  license,
  repository,
  type,
  dependencies,
  exports: exports$1,
  scripts
};
export {
  _package as default,
  dependencies,
  exports$1 as exports,
  license,
  name,
  repository,
  scripts,
  type,
  version
};
