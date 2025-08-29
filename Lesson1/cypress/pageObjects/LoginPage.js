class LoginPage {
    usernameInput = () => cy.get('[data-test="username"]')
    passwordInput = () => cy.get('[data-test="password"]')
    loginButton = () => cy.get('[data-test="login-button"]')

    fillUsername(username) {
        this.usernameInput().should('be.visible').type(username)
    }

    fillPassword(password) {
        this.passwordInput().should('be.visible').type(password)
    }

    clickLoginButton() {
        this.loginButton().should('be.visible').click()
    }

    loginWithValidCredentials(user) {
        this.fillUsername(user.username)
        this.fillPassword(user.password)
        this.clickLoginButton()
    }
}

export default new LoginPage()
