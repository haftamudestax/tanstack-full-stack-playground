
describe("Application homepage", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("should load the homepage successfully", () => {
    cy.location("pathname").should("eq", "/");
    cy.get("body").should("be.visible");
  });

  it("should render application content", () => {
    cy.get("body").should("not.be.empty");
    cy.get("body").find("*").should("have.length.greaterThan", 0);
  });

  it("should not display a browser error page", () => {
    cy.title().should("not.be.empty");
  });
});
