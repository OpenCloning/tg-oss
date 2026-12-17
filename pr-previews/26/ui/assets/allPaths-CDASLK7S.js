var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { I as IconSvgPaths16 } from "./index-ChNqlZb0.js";
import { I as IconSvgPaths20 } from "./index-BrdnFIgX.js";
import { p as pascalCase, I as IconSize } from "./index-C2nrZBV3.js";
function getIconPaths(name, size) {
  const key = pascalCase(name);
  return size === IconSize.STANDARD ? IconSvgPaths16[key] : IconSvgPaths20[key];
}
__name(getIconPaths, "getIconPaths");
export {
  IconSvgPaths16,
  IconSvgPaths20,
  getIconPaths
};
