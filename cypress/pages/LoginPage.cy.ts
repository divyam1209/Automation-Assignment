export class LoginPage {

  visit() {
    cy.visit("https://community.cloud.automationanywhere.digital/#/login");
  }

  enterUsername(username: string) {
    cy.get('input[name="username"]').should('be.visible').type(username);
  }

  enterPassword(password: string) {
    cy.get('input[name="password"]').should('be.visible').type(password);
  }

  clickLogin() {
    // Correct button selector
    cy.get('button[type="submit"]').contains("Log in").click();
  }

  assertLoginSuccess() {
    cy.contains("Automation", { timeout: 20000 }).should("be.visible");
  }

}
