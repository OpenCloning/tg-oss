const name = "shared-demo";
const version = "0.3.11";
const main = "./src/index.js";
const dependencies = { "@blueprintjs/core": "^6.25.0", "@opencloning/tg-oss-ui": "workspace:*", "classnames": "^2.3.2", "is-mobile": "^3.0.0", "react": "^18.3.1", "react-markdown": "9.0.1", "react-router-dom": "5" };
const _package = {
  name,
  version,
  "private": true,
  main,
  dependencies
};
export {
  _package as default,
  dependencies,
  main,
  name,
  version
};
