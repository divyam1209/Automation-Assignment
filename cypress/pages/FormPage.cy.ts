export class FormPage {

  openCreateFormMenu() {
    // Click top-right "Create" and select "Form..."
    cy.contains('button', 'Create', { timeout: 20000 })
      .should('be.visible')
      .click({ force: true });

    cy.contains('span', 'Form', { timeout: 20000 })
      .should('be.visible')
      .click({ force: true });

    cy.log('✔ Opened Create → Form dialog');

    cy.contains('div', 'Create form', { timeout: 20000 })
      .should('be.visible');
  }

  fillFormNameAndDescription(formName: string, description: string) {
    // Name field
    cy.get('input.textinput-cell-input-control[name="name"]', { timeout: 20000 })
      .should('be.visible')
      .clear({ force: true })
      .type(formName, { delay: 40, force: true });

    cy.log(`✔ Entered form name: ${formName}`);

    // Description field
    cy.get('input.textinput-cell-input-control[name="description"]', { timeout: 20000 })
      .should('be.visible')
      .clear({ force: true })
      .type(description, { delay: 30, force: true });

    cy.log('✔ Entered form description');
  }

  clickCreateAndEdit() {
    cy.contains('button', 'Create & edit', { timeout: 20000 })
      .should('be.visible')
      .click({ force: true });

    cy.log('✔ Clicked Create & edit');

    // Wait for designer area (not Save button — Save appears later)
    cy.contains('Properties', { timeout: 40000 })
      .should('be.visible');

    cy.log('✔ Designer loaded');
  }

  // ⭐ NEW METHOD — required to type into Form Designer "Form name"
  enterFormDesignerTitle(title: string) {
    // Click the label to activate the field
    cy.contains('span', 'Form name', { timeout: 40000 })
      .scrollIntoView()
      .click({ force: true });

    // Type into the input with name="title"
    cy.get('input[name="title"]', { timeout: 40000 })
      .should('be.visible')
      .click({ force: true })
      .clear({ force: true })
      .type(title, { force: true });

    cy.log(`✔ Typed designer form title: ${title}`);
  }
}
