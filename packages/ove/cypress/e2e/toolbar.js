describe("toolbar", function () {
  beforeEach(() => {
    cy.visit("");
  });

  it(`save tool should be disabled initially and then enabled after an edit is made`, () => {
    cy.get(`[data-test="saveTool"]`)
      .parent()
      .should("have.class", "bp3-disabled");
    cy.selectRange(2, 5);
    cy.get(".tg-menu-bar").contains("Edit").click();
    cy.get(".tg-menu-bar-popover").contains("Cut").realClick();
    cy.get(`[data-test="saveTool"]`)
      .parent()
      .should("not.have.class", "bp3-disabled");
  });
  it("should be able to have individual tool functionality overridden", function () {
    cy.tgToggle("overrideToolbarOptions");
    cy.get(`[data-test="veDownloadTool"]`).click();
    cy.contains("Download tool hit!");
    cy.get(`[data-test="my-overridden-tool-123"]`).click();
    cy.contains("cha-ching");
  });
  it("cutsite tool should toggle on and off cutsites", function () {
    cy.get(`.cutsiteLabelSelectionLayer`).should("exist");
    cy.get(`.veCutsite`).should("exist");
    cy.get(`.veRowViewCutsite.snip`).should("exist");
    cy.get(`.veRowViewCutsite.snipConnector`).should("exist");
    cy.get(`[data-test="cutsiteHideShowTool"]`).click();
    cy.get(`.cutsiteLabelSelectionLayer`).should("not.exist");
    cy.get(`.veCutsite`).should("not.exist");
    cy.get(`.veRowViewCutsite.snip`).should("not.exist");
    cy.get(`.veRowViewCutsite.snipConnector`).should("not.exist");
    cy.get(`[data-test="cutsiteHideShowTool"]`).click();
    cy.get(`.cutsiteLabelSelectionLayer`).should("exist");
    cy.get(`.veCutsite`).should("exist");
    cy.get(`.veRowViewCutsite.snip`).should("exist");
    cy.get(`.veRowViewCutsite.snipConnector`).should("exist");
  });
  // One test per format, so each starts from a fresh page (clicking the menu
  // again while the previous toast is showing is flaky in headless mode).
  // The demo sequence is called pj5_00001.
  [
    ["Download Genbank File", "pj5_00001.gb", "LOCUS       pj5_00001"],
    ["Download FASTA File", "pj5_00001.fasta", ">pj5_00001"],
    ["Download Teselagen JSON File", "pj5_00001.json", '"name": "pj5_00001"']
  ].forEach(([menuItem, filename, expectedContent]) => {
    it(`export tool should be able to ${menuItem}`, function () {
      const file = `${Cypress.config("downloadsFolder")}/${filename}`;
      cy.task("deleteFile", file);
      cy.get(`[data-test="veDownloadTool"]`).click();
      cy.contains(menuItem).click();
      cy.contains("File Downloaded Successfully");
      cy.readFile(file).should(content => {
        const text =
          typeof content === "string"
            ? content
            : JSON.stringify(content, null, 2);
        expect(text).to.include(expectedContent);
      });
    });
  });

  it("you should be able to undo and redo the deletion of several features", function () {
    cy.get(`[data-test="cutsiteHideShowTool"]`).click();
    cy.get(`[data-test="veUndoTool"]`).click();
    cy.contains("Undo Successful").should("not.exist");
    cy.get(".veCircularViewLabelText").contains("CAP site").click();
    cy.contains("Selecting 14 bps from 1115 to 1128");
    cy.focused().type("{backspace}");
    cy.contains("Sequence Deleted Successfully");
    cy.get(`[data-test="veUndoTool"]`).click();
    cy.contains("Undo Successful");
  });
});

Cypress.on("uncaught:exception", (err, runnable) => {
  // returning false here prevents Cypress from
  // failing the test
  console.warn("err, runnable:", err, runnable);
  return false;
});
