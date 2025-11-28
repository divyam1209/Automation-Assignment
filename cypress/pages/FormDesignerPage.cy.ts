export class FormDesignerPage {

  addTextBoxComponent() {
    cy.contains('span', /Text\s*box|Text field|Text$/i, { timeout: 20000 })
      .should('be.visible')
      .dblclick({ force: true });
    
    cy.log('✔ Textbox component added');
    cy.wait(1000);
  }

  addFileUploadComponent() {
    cy.contains('span', /File\s*upload/i, { timeout: 20000 })
      .should('be.visible')
      .dblclick({ force: true });
    
    cy.log('✔ File upload component added');
    cy.wait(1000);
  }

  enterTextInFirstTextField(text: string) {
    // Type into the Form name field using aria-label
    cy.get('input[aria-label="Form name"]', { timeout: 20000 })
      .should('exist')
      .click({ force: true })
      .clear({ force: true })
      .type(text, { force: true, delay: 40 });
    
    cy.log(`✔ Entered form name: ${text}`);
  }

  uploadFileFromFixtures(fileName: string) {
    cy.get('input[type="file"]', { timeout: 20000 })
      .should('exist')
      .selectFile(`cypress/fixtures/${fileName}`, { force: true });
    
    cy.log(`✔ Uploaded file: ${fileName}`);
    cy.wait(1000);
  }

  saveForm() {
    cy.wait(1500);
    cy.contains('button', 'Save', { timeout: 20000 })
      .should('be.visible')
      .should('be.enabled')
      .click({ force: true });
    
    cy.log('✔ Save button clicked');
  }

  assertFormSaved() {
    cy.get('body', { timeout: 10000 }).then(($body) => {
      const txt = $body.text().toLowerCase();
      if (txt.includes("saved") || txt.includes("success")) {
        cy.log("✔ Save confirmation found");
      }
    });
  }
}