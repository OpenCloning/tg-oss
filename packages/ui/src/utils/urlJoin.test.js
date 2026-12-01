import { urlJoin } from "./urlJoin";

describe("urlJoin", () => {
  it("joins parts with single slashes", () => {
    expect(urlJoin("https://a.com/", "/b/", "c")).toBe("https://a.com/b/c");
    expect(urlJoin("https://a.com", "b", "c.csv")).toBe(
      "https://a.com/b/c.csv"
    );
  });

  it("keeps the leading slash of a root-relative base", () => {
    expect(urlJoin("/", "exampleFiles", "x.csv")).toBe("/exampleFiles/x.csv");
    expect(urlJoin("/base/", "exampleFiles", "x.csv")).toBe(
      "/base/exampleFiles/x.csv"
    );
  });

  it("skips empty and missing parts", () => {
    expect(urlJoin("http://localhost:3000", "", "/foo")).toBe(
      "http://localhost:3000/foo"
    );
    expect(urlJoin("", "x")).toBe("x");
    expect(urlJoin("a", undefined, null, "b")).toBe("a/b");
  });

  it("keeps a trailing slash on the last part and protocol-relative urls", () => {
    expect(urlJoin("https://a.com", "b/")).toBe("https://a.com/b/");
    expect(urlJoin("//cdn.com/", "a")).toBe("//cdn.com/a");
  });
});
