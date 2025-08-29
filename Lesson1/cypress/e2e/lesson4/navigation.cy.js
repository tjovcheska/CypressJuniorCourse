it('should appear in cypress test runner', () => {

})

it('should navigate to saucedemo page', () => {
    cy.visit('https://www.saucedemo.com/', { timeout: 60000 })
    // cy.url().should('include', 'https://www.saucedemo.org/')
    cy.url().should('include', 'https://www.saucedemo.com/')
    cy.get('.login_logo').should('be.visible')
    cy.get('#root').should('be.visible').should('contain.text', 'Swag Labs')
    cy.get('.login_logo').should('be.visible').should('have.text', 'Swag Labs')
    cy.contains('Swag Labs').should('be.visible')
})
