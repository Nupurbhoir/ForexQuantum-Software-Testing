describe('ForexQuantum - Cypress E2E Currency Conversion & Swap Scenario', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('TC-CY-01: Converts 1000 USD to EUR and swaps currencies using swap button', () => {
    cy.get('#converter').scrollIntoView();
    cy.get('#converter h2').should('contain.text', 'Currency Converter');

    // Verify USD -> EUR conversion for 1000
    cy.get('#converter select').eq(0).select('USD');
    cy.get('#converter select').eq(1).select('EUR');
    cy.get('#converter input[type="number"]').clear().type('1000');

    cy.get('#converter .text-4xl').should('contain.text', '930.00 €');
    cy.contains('#converter div', '1 USD = 0.930000 EUR').should('be.visible');
    cy.screenshot('cypress-usd-to-eur-conversion');

    // Click Swap button and verify EUR -> USD inverse conversion
    cy.get('#converter button').click();
    cy.get('#converter select').eq(0).should('have.value', 'EUR');
    cy.get('#converter select').eq(1).should('have.value', 'USD');
    cy.get('#converter .text-4xl').should('contain.text', '1075.27 $');
    cy.contains('#converter div', '1 EUR = 1.075269 USD').should('be.visible');
    cy.screenshot('cypress-after-currency-swap');
  });
});
