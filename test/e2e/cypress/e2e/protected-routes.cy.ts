
describe("Protected task routes", () => {
  const protectedRoutes = [
    {
      name: "task dashboard",
      path: "/tasks",
    },
    {
      name: "create task page",
      path: "/tasks/new",
    },
    {
      name: "task detail page",
      path: "/tasks/test-task-id",
    },
  ];

  protectedRoutes.forEach(({ name, path }) => {
    it(`should redirect unauthenticated users from the ${name} to sign-in`, () => {
      cy.visit(path);

      cy.location("pathname").should("eq", "/auth/sign-in");

      cy.location("search").should("include", "redirect");

      cy.get('input[type="email"]').should("be.visible");
      cy.get('input[type="password"]').should("be.visible");
    });
  });

  it("should preserve the requested task route in the redirect parameter", () => {
    cy.visit("/tasks/new");

    cy.location("pathname").should("eq", "/auth/sign-in");

    cy.location("search").then((search) => {
      const params = new URLSearchParams(search);

      expect(params.get("redirect")).to.equal("/tasks/new");
    });
  });

  it("should display the sign-in page after accessing a protected task route", () => {
    cy.visit("/tasks/test-task-id");

    cy.contains("Sign in").should("be.visible");
  });
});
