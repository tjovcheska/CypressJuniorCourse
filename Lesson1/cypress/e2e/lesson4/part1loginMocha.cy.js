// Lesson 4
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

describe('Login functionality', () => {
    describe('Positive test cases', () => {
        it('should login with valid credentials as standard_user', () => {
            cy.visit('https://www.saucedemo.com/')
            cy.get('[data-test="username"]').should('be.visible').type('standard_user')
            cy.get('[data-test="password"]').should('be.visible').type('secret_sauce')
            // cy.get('[data-test="login-button"]').should('be.visible').type('Login')
            cy.get('[data-test="login-button"]').should('be.visible').click()
            cy.url().should('include', '/inventory.html')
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
    })

    describe('Negative test cases', () => {
        it('should login with invalid credentials', () => {
            // cy.visit('https://www.saucedemo.com/')
            cy.visit('/')
            cy.get('[data-test="username"]').should('be.visible').type('Teodora')
            cy.get('[data-test="password"]').should('be.visible').type('1234')
            cy.get('[data-test="login-button"]').should('be.visible').click()
            cy.get('[data-test="error"]').should('be.visible').should('have.text', 'Epic sadface: Username and password do not match any user in this service')
            cy.url().should('eq', 'https://www.saucedemo.com/')
        })
    })
})
