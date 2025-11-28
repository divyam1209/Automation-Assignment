export class MessageBoxPage {

  waitForEditor() {
    cy.get('[aria-label="Zoom in"]', { timeout: 60000 }).should('be.visible');

    cy.contains('span', 'Variables', { timeout: 30000 }).should('be.visible');

    cy.get('input[placeholder="Search actions"]', { timeout: 20000 })
      .should('be.visible')
      .clear({ force: true })
      .type('message box', { delay: 40, force: true });

    cy.contains('span', /^Message box$/i, { timeout: 20000 })
      .should('be.visible');
  }


  addMessageBox(message: string) {

    cy.wait(800);

    // ⭐ Insert Message Box
    cy.get('span.editor-palette-item__child-label .clipped-text__string--for_presentation')
      .contains('Message box')
      .dblclick({ force: true });

    cy.log('✔ Message Box Inserted');

    // ⭐ Select Node
    cy.contains('span', 'Message box')
      .filter(':visible')
      .click({ force: true });

    cy.wait(400);


    // -------------------------------------------------------------------
    // FIELD 1: Window Title
    // -------------------------------------------------------------------
    cy.get('.textinput-cell-input-content')
      .eq(0)
      .invoke('text', '')
      .click({ force: true })
      .type('Automation Anywhere Enterprise Client', { force: true });


    // -------------------------------------------------------------------
    // FIELD 2: Message Text
    // -------------------------------------------------------------------
    cy.get('.textinput-cell-input-content')
      .eq(1)
      .invoke('text', '')
      .click({ force: true })
      .type(message, { delay: 30, force: true });


    // -------------------------------------------------------------------
    // FIELD 3: Scrollbar After Lines  (FINAL FIX)
    // -------------------------------------------------------------------
    cy.get('.textinput-cell-input-content')
      .eq(2)
      .click({ force: true })                 // focus
      .type('{selectall}{backspace}', { force: true })  // select + delete
      .invoke('text', '')                     // hard clear
      .click({ force: true })                 // re-focus
      .type('30', { force: true });           // final value

    cy.log('✔ Scrollbar lines corrected to 30');
  }


  saveBot() {
    cy.contains('button', 'Save', { timeout: 15000 })
      .should('be.visible')
      .click({ force: true });

    cy.log('✔ Bot saved successfully');
    cy.wait(1500);
  }

}
