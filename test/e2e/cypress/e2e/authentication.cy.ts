
describe("Authentication pages", () => {
  describe("Sign-in page", () => {
    beforeEach(() => {
      cy.visit("/auth/sign-in");
    });

    it("should display the sign-in page", () => {
      cy.contains("Welcome back").should("be.visible");
      cy.contains("Sign in to access your workspace.").should("be.visible");

      cy.get('input[name="email"]').should("be.visible");
      cy.get('input[name="password"]').should("be.visible");

      cy.contains("button", "Sign in").should("be.visible");
    });

    it("should provide a forgot-password link", () => {
      cy.contains("a", "Forgot password?")
        .should("be.visible")
        .and("have.attr", "href")
        .and("include", "/auth/forgot-password");
    });

    it("should display the password-updated message", () => {
  cy.visit("/auth/sign-in?passwordUpdated=1");

  cy.location("pathname").should("eq", "/auth/sign-in");

  cy.contains(
    "Your password has been updated. You can now sign in.",
  ).should("be.visible");
});

    it("should require email and password", () => {
      cy.get('input[name="email"]').should("have.attr", "required");
      cy.get('input[name="password"]').should("have.attr", "required");
    });
  });

  describe("Sign-up page", () => {
    beforeEach(() => {
      cy.visit("/auth/sign-up");
    });

    it("should display the registration form", () => {
      cy.contains("Create your account").should("be.visible");

      cy.get('input[name="displayName"]').should("be.visible");
      cy.get('input[name="email"]').should("be.visible");
      cy.get('input[name="password"]').should("be.visible");

      cy.contains("button", "Create account").should("be.visible");
    });

    it("should display the password requirement", () => {
      cy.contains("Your password must contain at least 8 characters.")
        .should("be.visible");
    });

    it("should provide a link to sign in", () => {
      cy.contains("a", "Sign in")
        .should("be.visible")
        .and("have.attr", "href")
        .and("include", "/auth/sign-in");
    });

    it("should require all registration fields", () => {
      cy.get('input[name="displayName"]').should("have.attr", "required");
      cy.get('input[name="email"]').should("have.attr", "required");
      cy.get('input[name="password"]').should("have.attr", "required");
    });
  });

  describe("Protected routes", () => {
    it("should redirect unauthenticated visitors from tasks to sign-in", () => {
      cy.visit("/tasks");

      cy.location("pathname").should("eq", "/auth/sign-in");
      cy.location("search").should("include", "redirect=");
    });
  });
});
