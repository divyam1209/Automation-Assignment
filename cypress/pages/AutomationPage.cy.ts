export class AutomationPage {

  openAutomationMenu() {
    cy.contains("span", "Automation", { timeout: 10000 }).click();
  }

  assertAutomationPageLoaded() {
    cy.contains("span", "Bots", { timeout: 15000 }).should("be.visible");
  }

}
