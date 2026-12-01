// Join url parts with single slashes between them, e.g.
// urlJoin("https://a.com/", "/b/", "c") -> "https://a.com/b/c"
export function urlJoin(...parts) {
  const last = parts.length - 1;
  return parts
    .map((part, i) => {
      let p = String(part ?? "");
      if (i > 0) p = p.replace(/^\/+/, "");
      if (i < last) p = p.replace(/\/+$/, "");
      return p;
    })
    .filter(p => p !== "")
    .join("/");
}
