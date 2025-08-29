class CheckoutPage {
    continueButton = () => cy.get('[data-test="continue"')
    checkoutPageTitle = () => cy.get('[data-test="title"')
    checkoutFormFirstName = () => cy.get('[data-test="firstName"')
    checkoutFormLastName = () => cy.get('[data-test="lastName"')
    checkoutFormPostalCode = () => cy.get('[data-test="postalCode"')

    fillOutCheckoutForm(firstName, lastName, postalCode) {
        this.checkoutFormFirstName().should('be.visible').clear().type(firstName)
        this.checkoutFormLastName().should('be.visible').clear().type(lastName)
        this.checkoutFormPostalCode().should('be.visible').clear().type(postalCode)
    }

    submitCheckoutForm() {
        this.continueButton().should('be.visible').click()
    }

}

export default new CheckoutPage();
