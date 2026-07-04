describe("Memory Game App", () => {
  it("should load the app", () => {
    cy.visit("http://localhost:8083");
    cy.contains("Memory").should("exist");
  });
});