// Lesson 3
it('should login with invalid credentials', () => {
    // cy.visit('https://www.saucedemo.com/')
    cy.visit('/')
    cy.get('[data-test="username"]').should('be.visible').type('Teodora')
    cy.get('[data-test="password"]').should('be.visible').type('1234')
    cy.get('[data-test="login-button"]').should('be.visible').click()
    cy.get('[data-test="error"]').should('be.visible').should('have.text', 'Epic sadface: Username and password do not match any user in this service')
    cy.url().should('eq', 'https://www.saucedemo.com/')
})

it('should login with valid credentials as standard_user on mobile', () => {
    cy.visit('/')
    cy.viewport('iphone-6')
    cy.get('[data-test="username"]').should('be.visible').type('standard_user')
    cy.get('[data-test="password"]').should('be.visible').type('secret_sauce')
    // cy.get('[data-test="login-button"]').should('be.visible').type('Login')
    cy.get('[data-test="login-button"]').should('be.visible').click()
    cy.url().should('include', '/inventory.html')
})
