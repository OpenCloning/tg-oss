const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./allPaths-ibbCi42W.js","./index-ChNqlZb0.js","./index-BrdnFIgX.js","./index-DnwMWPN7.js","./index-_0N6PdDi.css"])))=>i.map(i=>d[i]);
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
import { _ as __vitePreload } from "./index-DnwMWPN7.js";
const allPathsLoader = /* @__PURE__ */ __name((name, size) => __async(void 0, null, function* () {
  const { getIconPaths } = yield __vitePreload(() => __async(void 0, null, function* () {
    const { getIconPaths: getIconPaths2 } = yield import(
      /* webpackChunkName: "blueprint-icons-all-paths" */
      "./allPaths-ibbCi42W.js"
    );
    return { getIconPaths: getIconPaths2 };
  }), true ? __vite__mapDeps([0,1,2,3,4]) : void 0, import.meta.url);
  return getIconPaths(name, size);
}), "allPathsLoader");
export {
  allPathsLoader
};
