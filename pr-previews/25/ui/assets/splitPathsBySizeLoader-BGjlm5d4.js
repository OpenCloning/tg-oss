var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __async = (__this, __arguments, generator) => {
  return new Promise((resolve, reject) => {
    var fulfilled = (value) => {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    };
    var rejected = (value) => {
      try {
        step(generator.throw(value));
      } catch (e) {
        reject(e);
      }
    };
    var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
    step((generator = generator.apply(__this, __arguments)).next());
  });
};
import { p as pascalCase, I as IconSize, _ as __vitePreload } from "./index-BzBBBvz_.js";
const splitPathsBySizeLoader = /* @__PURE__ */ __name((name, size) => __async(void 0, null, function* () {
  const key = pascalCase(name);
  let pathsRecord;
  if (size === IconSize.STANDARD) {
    pathsRecord = yield __vitePreload(() => import(
      /* webpackChunkName: "blueprint-icons-16px-paths" */
      "./index-ChNqlZb0.js"
    ).then((n) => n.I), true ? [] : void 0, import.meta.url);
  } else {
    pathsRecord = yield __vitePreload(() => import(
      /* webpackChunkName: "blueprint-icons-20px-paths" */
      "./index-BrdnFIgX.js"
    ).then((n) => n.I), true ? [] : void 0, import.meta.url);
  }
  return pathsRecord[key];
}), "splitPathsBySizeLoader");
export {
  splitPathsBySizeLoader
};
