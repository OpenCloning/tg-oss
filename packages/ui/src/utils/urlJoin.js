// Join url parts with single slashes between them, e.g.
// urlJoin("https://a.com/", "/b/", "c") -> "https://a.com/b/c"
// urlJoin("/", "b") -> "/b" (a root-relative first part keeps its slash)
export function urlJoin(...parts) {
  const last = parts.length - 1;
  const joined = parts
    .map((part, i) => {
      let p = String(part ?? "");
      if (i > 0) p = p.replace(/^\/+/, "");
      if (i < last) p = p.replace(/\/+$/, "");
      return p;
    })
    .filter(p => p !== "")
    .join("/");
  const rootRelative = String(parts[0] ?? "").startsWith("/");
  return rootRelative && !joined.startsWith("/") ? `/${joined}` : joined;
}
