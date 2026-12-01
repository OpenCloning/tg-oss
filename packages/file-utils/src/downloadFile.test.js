import { downloadFile } from "./downloadFile";

describe("downloadFile", () => {
  let created, revoked, clicks, timers, originals, onClick;

  beforeEach(() => {
    created = [];
    revoked = [];
    clicks = [];
    timers = [];
    originals = {
      createObjectURL: URL.createObjectURL,
      revokeObjectURL: URL.revokeObjectURL,
      setTimeout: global.setTimeout
    };
    URL.createObjectURL = blob => {
      created.push(blob);
      return `blob:fake/${created.length}`;
    };
    URL.revokeObjectURL = url => revoked.push(url);
    global.setTimeout = fn => timers.push(fn);
    onClick = e => {
      e.preventDefault(); // jsdom can't navigate
      const a = e.target;
      clicks.push({
        href: a.href,
        download: a.download,
        inDocument: document.body.contains(a)
      });
    };
    document.addEventListener("click", onClick);
  });

  afterEach(() => {
    document.removeEventListener("click", onClick);
    URL.createObjectURL = originals.createObjectURL;
    URL.revokeObjectURL = originals.revokeObjectURL;
    global.setTimeout = originals.setTimeout;
  });

  it("downloads a string with the given name and type", async () => {
    downloadFile("LOCUS x", "seq.gb", "text/plain");

    expect(clicks).toEqual([
      { href: "blob:fake/1", download: "seq.gb", inDocument: true }
    ]);
    expect(created[0].type).toStartWith("text/plain");
    expect(await created[0].text()).toBe("LOCUS x");
    expect(document.querySelector("a")).toBeNull(); // link removed again
  });

  it("downloads a Blob as is", () => {
    const blob = new Blob(["x"], { type: "image/png" });
    downloadFile(blob, "map.png");
    expect(created[0]).toBe(blob);
    expect(clicks[0].download).toBe("map.png");
  });

  it("defaults the name and type", () => {
    downloadFile("x");
    expect(clicks[0].download).toBe("download");
    expect(created[0].type).toBe("application/octet-stream");
  });

  it("frees the object url later", () => {
    downloadFile("x", "a.txt");
    expect(revoked).toEqual([]);
    timers.forEach(fn => fn());
    expect(revoked).toEqual(["blob:fake/1"]);
  });
});
