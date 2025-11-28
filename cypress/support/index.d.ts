declare namespace Cypress {
  interface Chainable {
    apiLogin(): Chainable<string>;
  }
}
