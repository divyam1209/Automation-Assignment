export class BotsPage {

  botsParentFolder = () =>
    cy.contains('span', /^Bots$/, { timeout: 20000 });

  sampleBotsFolder = () =>
    cy.contains('span', 'Sample bots', { timeout: 20000 });

  createButton = () =>
    cy.contains('button', 'Create', { timeout: 15000 });

  taskBotOption = () =>
    cy.contains('span', 'Task Bot', { timeout: 15000 });

  // ✔ Same method as username/password
  botNameField = () =>
    cy.get('input[name="name"]', { timeout: 15000 });

  createBotConfirm = () =>
    cy.contains('button', 'Create & edit', { timeout: 15000 });


  navigateToSampleBots() {
    this.botsParentFolder().should('be.visible').click({ force: true });

    this.sampleBotsFolder().should('be.visible').click({ force: true });

    cy.get("body").then(($b) => {
      if ($b.find(".ag-center-cols-container").length) {
        cy.get(".ag-center-cols-container").should("be.visible");
      } else {
        cy.contains("create a bot").should("be.visible");
      }
    });
  }

  clickCreateButton() {
    this.createButton()
      .should("be.visible")
      .should("not.be.disabled")
      .click({ force: true });
  }

  selectCreateBot() {
    this.taskBotOption()
      .should("be.visible")
      .click({ force: true });
  }

  enterBotName(name: string) {
    this.botNameField()
      .should("be.visible")
      .clear({ force: true })
      .type(name, { force: true });
  }

  confirmCreateBot() {
    this.createBotConfirm()
      .should("be.visible")
      .click({ force: true });
  }

}
