const name = "@opencloning/tg-oss-ui";
const version = "2.0.0";
const license = "MIT";
const main = "./src/index.js";
const types = "./index.d.ts";
const type = "module";
const repository = { "type": "git", "url": "git+https://github.com/OpenCloning/tg-oss.git" };
const exports$1 = { ".": { "types": "./index.d.ts", "import": "./index.es.js", "require": "./index.cjs" }, "./style.css": "./style.css" };
const dependencies = { "@blueprintjs/core": "^6.25.0", "@blueprintjs/datetime": "^6.3.7", "@blueprintjs/icons": "^6.17.0", "@blueprintjs/select": "^6.4.7", "@dnd-kit/core": "^6.1.0", "@dnd-kit/modifiers": "^7.0.0", "@dnd-kit/sortable": "^8.0.0", "@dnd-kit/utilities": "3.2.2", "@opencloning/tg-oss-file-utils": "workspace:*", "@teselagen/react-table": "6.10.18", "classnames": "^2.3.2", "color": "^3.2.1", "date-fns": "^2.28.0", "dayjs": "^1.10.4", "fuse.js": "^6.6.2", "immer": "^9.0.15", "lodash-es": "^4.17.21", "math-expression-evaluator": "^1.3.7", "nanoid": "^5.1.16", "papaparse": "5.3.2", "react-color": "^2.19.3", "react-dropzone": "^11.4.2", "react-redux": "^8.0.5", "react-rnd": "^10.2.4", "react-router-dom": "5", "recompose": "npm:react-recompose@0.31.1", "redux": "^4.1.2", "redux-form": "^8.3.10", "reselect": "^4.1.7", "tippy.js": "^6.3.7", "use-deep-compare-effect": "^1.6.1", "write-excel-file": "^4.1.9" };
const peerDependencies = { "react": "^18.3.1", "react-dom": "^18.3.1" };
const devDependencies = { "chance": "1.1.11", "react": "^18.3.1", "react-dom": "^18.3.1", "react-markdown": "9.0.1", "redux-thunk": "2.4.1", "remark-gfm": "^4.0.0" };
const scripts = { "start": "yarn run -T vite", "build": "bun ../../tools/scripts/build.mjs", "build:demo": "bun ../../tools/scripts/build.mjs --mode=demo", "build:umd": "bun ../../tools/scripts/build.mjs --mode=umd", "lint": 'yarn run -T eslint "**/*.{ts,tsx,js,jsx}" package.json --max-warnings=0', "test": "cd ../.. && bun test packages/ui", "e2e": "node ../../tools/scripts/e2e.mjs run --e2e", "launch-e2e": "node ../../tools/scripts/e2e.mjs open --e2e --browser chrome" };
const _package = {
  name,
  version,
  license,
  main,
  types,
  type,
  repository,
  exports: exports$1,
  dependencies,
  peerDependencies,
  devDependencies,
  scripts
};
export {
  _package as default,
  dependencies,
  devDependencies,
  exports$1 as exports,
  license,
  main,
  name,
  peerDependencies,
  repository,
  scripts,
  type,
  types,
  version
};
