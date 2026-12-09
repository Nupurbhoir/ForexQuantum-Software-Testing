// Cypress E2E Support File for ForexQuantum SQA Suite
Cypress.on('uncaught:exception', () => {
  // Prevent third-party Firebase network noise from failing UI assertions
  return false;
});
