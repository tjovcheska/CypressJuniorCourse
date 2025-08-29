// Lesson 2
it('should appear in cypress test runner', () => {

})


// function doSomething() {
//     console.log('Something')
// }

// () => console.log('Something')

// function addition(a, b) {
//     console.log(a + b)
//     return a + b
// }

// (a, b) => a + b

// function testFunction(name, callback) {
//     console.log(name)
//     callback()
// }

// testFunction('should appear in cypress test runner', addition)

it('should navigate to saucedemo page', () => {
    cy.visit('https://www.saucedemo.com/', { timeout: 60000 })
    // cy.url().should('include', 'https://www.saucedemo.org/')
    cy.url().should('include', 'https://www.saucedemo.com/')
    cy.get('.login_logo').should('be.visible')
    cy.get('#root').should('be.visible').should('contain.text', 'Swag Labs')
    cy.get('.login_logo').should('be.visible').should('have.text', 'Swag Labs')
    cy.contains('Swag Labs').should('be.visible')
})

it('should login with valid credentials as standard_user', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="username"]').should('be.visible').type('standard_user')
    cy.get('[data-test="password"]').should('be.visible').type('secret_sauce')
    // cy.get('[data-test="login-button"]').should('be.visible').type('Login')
    cy.get('[data-test="login-button"]').should('be.visible').click()
    cy.url().should('include', '/inventory.html')
})
