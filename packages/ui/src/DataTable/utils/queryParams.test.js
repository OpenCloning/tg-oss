import { getCurrentParamsFromUrl, setCurrentParamsOnUrl } from "./queryParams";

function writeUrl(params) {
  let search;
  setCurrentParamsOnUrl(params, ({ search: s }) => (search = s));
  return search;
}

describe("DataTable url params", () => {
  const params = {
    page: 2,
    pageSize: 25,
    searchTerm: "foo bar",
    order: ["name", "-age"],
    filters: [
      { filterOn: "name", selectedFilter: "textContains", filterValue: "a b" },
      { filterOn: "age", selectedFilter: "inRange", filterValue: [1, 5] },
      { filterOn: "type", selectedFilter: "inList", filterValue: ["x", "y"] }
    ]
  };

  it("reads back what it writes", () => {
    const search = writeUrl(params);
    expect(search.startsWith("?")).toBe(true);
    expect(getCurrentParamsFromUrl({ search })).toEqual({
      page: "2",
      pageSize: "25",
      searchTerm: "foo bar",
      order: ["name", "-age"],
      filters: params.filters
    });
  });

  it("reads urls written by the previous qs-based version", () => {
    // qs.stringify output for the params above (%20 for spaces, %3A for ":")
    const search =
      "?page=2&pageSize=25&searchTerm=foo%20bar&order=name___-age" +
      "&filters=name__textContains__a%20b%3A%3Aage__inRange__1%3B5%3A%3Atype__inList__x%3By";
    expect(getCurrentParamsFromUrl({ search })).toEqual(
      getCurrentParamsFromUrl({ search: writeUrl(params) })
    );
  });

  it("skips undefined values and writes null as an empty value, like qs", () => {
    expect(writeUrl({ page: 1, searchTerm: undefined, pageSize: null })).toBe(
      "?page=1&pageSize="
    );
  });

  it("handles an empty url", () => {
    expect(getCurrentParamsFromUrl({ search: "" })).toEqual({
      order: undefined,
      filters: undefined
    });
  });
});
