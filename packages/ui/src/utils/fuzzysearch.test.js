import fuzzysearch from "./fuzzysearch";

describe("fuzzysearch", () => {
  it("matches when the needle's characters appear in order", () => {
    expect(fuzzysearch("twl", "cartwheel")).toBe(true);
    expect(fuzzysearch("cart", "cartwheel")).toBe(true);
    expect(fuzzysearch("", "cartwheel")).toBe(true);
    expect(fuzzysearch("cartwheel", "cartwheel")).toBe(true);
  });

  it("does not match out of order, missing or longer needles", () => {
    expect(fuzzysearch("lwt", "cartwheel")).toBe(false);
    expect(fuzzysearch("cx", "cartwheel")).toBe(false);
    expect(fuzzysearch("cartwheels", "cartwheel")).toBe(false);
    expect(fuzzysearch("Cart", "cartwheel")).toBe(false); // case sensitive
  });
});
