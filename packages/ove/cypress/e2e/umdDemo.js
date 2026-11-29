// UMDDemo.html loads the published UMD bundle from unpkg. To test this repo's code instead, build
// the bundle here (only the CI job that runs this spec pays for it) and serve it in place of the
// unpkg files.
const UNPKG = "https://unpkg.com/@opencloning/tg-oss-ove";
const DIST = "../../dist/ove";

describe("umd demo", function () {
  before(() => {
    cy.task("buildUmd", null, { timeout: 300000 });
  });
  beforeEach(() => {
    cy.readFile(`${DIST}/index.umd.js`).then(body =>
      cy.intercept("GET", `${UNPKG}/index.umd.js`, {
        body,
        headers: { "content-type": "application/javascript" }
      })
    );
    cy.readFile(`${DIST}/style.css`).then(body =>
      cy.intercept("GET", `${UNPKG}/style.css`, {
        body,
        headers: { "content-type": "text/css" }
      })
    );
  });
  it(`the umd demo should load and show the editors`, () => {
    cy.visit("/UMDDemo.html");
    cy.contains("Untitled Sequence");
    cy.contains("Another Sequence");
    cy.contains("Wait for Me!");
    cy.contains(".veRowViewFeature", "2nd Feature");
  });
});
