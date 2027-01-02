
describe("Task management access", () => {
  describe("Task dashboard", () => {
    it("should redirect unauthenticated visitors to sign-in", () => {
      cy.visit("/tasks");

      cy.location("pathname").should("eq", "/auth/sign-in");
    });
  });

  describe("Create task page", () => {
    it("should redirect unauthenticated visitors to sign-in", () => {
      cy.visit("/tasks/new");

      cy.location("pathname").should("eq", "/auth/sign-in");
    });
  });

  describe("Task detail page", () => {
    it("should redirect unauthenticated visitors to sign-in", () => {
      cy.visit("/tasks/test-task-id");

      cy.location("pathname").should("eq", "/auth/sign-in");
    });
  });

  describe("Task route redirect preservation", () => {
    it("should preserve the requested task detail URL", () => {
      cy.visit("/tasks/test-task-id");

      cy.location("pathname").should("eq", "/auth/sign-in");

      cy.location("search").then((search) => {
        const params = new URLSearchParams(search);

        expect(params.get("redirect")).to.equal("/tasks/test-task-id");
      });
    });
  });
});
