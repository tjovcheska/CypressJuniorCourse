// Lesson 4
describe('Login functionality', () => {
    beforeEach(() => {
        cy.visit('')
    })

    describe('Positive test cases', () => {
        afterEach(() => {
            cy.contains('Open Menu').should('be.visible').click()
            cy.get('[data-test="logout-sidebar-link"]').should('be.visible').click()
        })

        it('should login with valid credentials as standard_user', () => {
            cy.fixture('users').then((users) => {
                // cy.log(users);
                cy.get('[data-test="username"]')
                    .should('be.visible')
                    .type(users.standard_user.username)
                cy.get('[data-test="password"]')
                    .should('be.visible')
                    .type(users.standard_user.password)
                cy.get('[data-test="login-button"]').should('be.visible').click()
                cy.url().should('include', '/inventory.html')
            })
        })

        it('should login with valid credentials as problem_user', () => {
            cy.fixture('users').then((users) => {
                // cy.log(users);
                cy.get('[data-test="username"]')
                    .should('be.visible')
                    .type(users.problem_user.username)
                cy.get('[data-test="password"]')
                    .should('be.visible')
                    .type(users.problem_user.password)
                cy.get('[data-test="login-button"]').should('be.visible').click()
                cy.url().should('include', '/inventory.html')
            })
        })

        it('should login with valid credentials as visual_user', () => {
            cy.fixture('users').then((users) => {
                // cy.log(users);
                cy.get('[data-test="username"]')
                    .should('be.visible')
                    .type(users.visual_user.username)
                cy.get('[data-test="password"]')
                    .should('be.visible')
                    .type(users.visual_user.password)
                cy.get('[data-test="login-button"]').should('be.visible').click()
                cy.url().should('include', '/inventory.html')
            })
        })

        it('should login with valid credentials as standard_user on mobile', () => {
            cy.viewport('iphone-6')
            cy.get('[data-test="username"]').should('be.visible').type('standard_user')
            cy.get('[data-test="password"]').should('be.visible').type('secret_sauce')
            cy.get('[data-test="login-button"]').should('be.visible').click()
            cy.url().should('include', '/inventory.html')
        })

        it.skip('should logout after login', () => {
            cy.get('[data-test="username"]').should('be.visible').type('standard_user')
            cy.get('[data-test="password"]').should('be.visible').type('secret_sauce')
            cy.get('[data-test="login-button"]').should('be.visible').click()
            cy.url().should('include', '/inventory.html')

            cy.contains('Open Menu').should('be.visible').click()
            cy.get('[data-test="logout-sidebar-link"]').should('be.visible').click()
        })
    })

    describe('Negative test cases', () => {
        it('should login with invalid credentials', () => {
            cy.get('[data-test="username"]').should('be.visible').type('Teodora')
            cy.get('[data-test="password"]').should('be.visible').type('1234')
            cy.get('[data-test="login-button"]').should('be.visible').click()
            cy.get('[data-test="error"]').should('be.visible').should('have.text', 'Epic sadface: Username and password do not match any user in this service')
            cy.url().should('eq', 'https://www.saucedemo.com/')
        })

        it('should prevent login with locked out user', () => {
            cy.get('[data-test="username"]')
                .should('be.visible')
                .type('locked_out_user')
            cy.get('[data-test="password"]')
                .should('be.visible')
                .type('secret_sauce')
            cy.get('[data-test="login-button"]')
                .should('be.visible')
                .click()
            cy.get('[data-test="error"]')
                .should('be.visible')
                .should('have.text', 'Epic sadface: Sorry, this user has been locked out.')

            cy.url().should('eq', 'https://www.saucedemo.com/')
        })
    })
})
