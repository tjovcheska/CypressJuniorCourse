import LoginPage from '../../pageObjects/LoginPage'
import Navigation from '../../pageObjects/Navigation'
import InventoryPage from '../../pageObjects/InventoryPage'
import CheckoutPage from '../../pageObjects/CheckoutPage'

describe('Checkout page', () => {
    beforeEach(() => {
        Navigation.goToLoginPage()
        cy.fixture('users').then(users => {
            LoginPage.loginWithValidCredentials(users.standard_user)
        })
    })

    it('should show tthe same items in the card as added', () => {
        InventoryPage.bikeLightsItem().should('be.visible').click()
        InventoryPage.onesieItem().should('be.visible').click()
        cy.get('[data-test="shopping-cart-link"]').click()
        cy.get('[data-test="inventory-item"]').should('have.length', 2)
        cy.get('[data-test="inventory-item-name"]').first().should('have.text', 'Sauce Labs Bike Light')
        cy.get('[data-test="inventory-item-name"]').last().should('have.text', 'Sauce Labs Onesie')
    })

    it('should navigate back to inventory page from cart page', () => {
        cy.get('[data-test="shopping-cart-link"]').click()
        cy.get('[data-test="continue-shopping"]').click()
        Navigation.verifyUrlContains("/inventory.html")
    })

    it('should successfully fill out checkout form', () => {
        InventoryPage.bikeLightsItem().should('be.visible').click()
        InventoryPage.shoppingCartLink().click()
        InventoryPage.checkoutButton().click()
        cy.fixture('checkout').then((checkout) => {
            const firstName = checkout.shoppers.shopper1.firstName
            const lastName = checkout.shoppers.shopper1.lastName
            const postalCode = checkout.shoppers.shopper1.postalCode

            CheckoutPage.fillOutCheckoutForm(firstName, lastName, postalCode)
        })
        CheckoutPage.submitCheckoutForm()
    })
})