const name = "@opencloning/tg-oss-range-utils";
const version = "1.0.1";
const license = "MIT";
const type = "module";
const repository = { "type": "git", "url": "git+https://github.com/OpenCloning/tg-oss.git" };
const dependencies = { "lodash-es": "^4.17.21" };
const scripts = { "build": "bun ../../tools/scripts/build.mjs", "lint": 'yarn run -T eslint "**/*.{ts,tsx,js,jsx}" package.json --max-warnings=0', "test": "cd ../.. && bun test packages/range-utils" };
const _package = {
  name,
  version,
  license,
  type,
  repository,
  dependencies,
  scripts
};
export {
  _package as default,
  dependencies,
  license,
  name,
  repository,
  scripts,
  type,
  version
};
