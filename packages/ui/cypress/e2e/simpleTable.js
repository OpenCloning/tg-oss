describe("simpleTable.spec", () => {
  it(`field.type="markdown" is shown as plain text`, () => {
    cy.visit("#/DataTable%20-%20SimpleTable");
    cy.contains(`.rt-td`, `*I'm some markdown*`);
    cy.contains(`.rt-td`, "**more markdown**");
  });
  it(`orderByFirstColumn option should work for local tables`, () => {
    cy.visit(`#/DataTable%20-%20SimpleTable?orderByFirstColumn=true`);
    cy.get(`[data-test="Url"] .tg-sort-arrow-container`);
  });
});
