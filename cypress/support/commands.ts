Cypress.Commands.add("apiLogin", () => {

  cy.log("⚠ API Login is MOCKED because Community Edition has no API.");

  // Fake token
  const fakeToken = "mocked-token-12345";

  // Store token in Cypress env
  Cypress.env("authToken", fakeToken);

  cy.log("✔ Mock API Login Successful, token stored");

  // ❌ DO NOT RETURN ANYTHING
});
