const name = "@opencloning/tg-oss-bio-parsers";
const version = "1.0.2";
const license = "MIT";
const type = "module";
const repository = { "type": "git", "url": "git+https://github.com/OpenCloning/tg-oss.git" };
const dependencies = { "@gmod/gff": "^1.2.1", "@opencloning/tg-oss-range-utils": "workspace:*", "@opencloning/tg-oss-sequence-utils": "workspace:*", "bufferpack": "^0.0.6", "color": "3.2.1", "events": "^3.3.0", "fast-xml-parser": "^5.12.1", "fflate": "^0.8.3", "lodash-es": "^4.17.21", "validate.io-nonnegative-integer-array": "^1.0.1" };
const exports$1 = { ".": { "types": "./index.d.ts", "import": "./index.js", "require": "./index.cjs" } };
const scripts = { "build": "bun ../../tools/scripts/build.mjs", "lint": 'yarn run -T eslint "**/*.{ts,tsx,js,jsx}" package.json --max-warnings=0', "test": "cd ../.. && bun test packages/bio-parsers" };
const devDependencies = { "@types/events": "^3" };
const _package = {
  name,
  version,
  license,
  type,
  repository,
  dependencies,
  exports: exports$1,
  scripts,
  devDependencies
};
export {
  _package as default,
  dependencies,
  devDependencies,
  exports$1 as exports,
  license,
  name,
  repository,
  scripts,
  type,
  version
};
