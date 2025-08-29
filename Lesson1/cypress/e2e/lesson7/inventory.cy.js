// Lesson 5
import LoginPage from '../../pageObjects/LoginPage'
import Navigation from '../../pageObjects/Navigation'
import InventoryPage from '../../pageObjects/InventoryPage'

describe('Inventory page', () => {
    beforeEach(() => {
        Navigation.goToLoginPage()
        cy.fixture('users').then((users) => {
            LoginPage.loginWithValidCredentials(users.standard_user)
        })
    })

    it('Should count the number of displayed items', () => {
        cy.fixture('invnetory').then((invnetory) => {
            const expectedNumber = invnetory.totalNumberOfItems
            InventoryPage.assertNumberOfItems(expectedNumber)
        })

        // cy.get('[data-test="inventory-item"').should("be.visible")
        // cy.contains("Add to cart").should('be.visible')
        // cy.get('button').click({multiple: true})
    })

    it('should sort inventory items by name from Z to A', () => {
        cy.fixture('invnetory').then((invnetory) => {
            const sortingOption = invnetory.sortingOptions.ZtoA
            InventoryPage.sortItemsBy(sortingOption)
        })
        InventoryPage.inventoryItemName().first().should("have.text", "Test.allTheThings() T-Shirt (Red)")
        InventoryPage.inventoryItemName().last().should("have.text", "Sauce Labs Backpack")

        // cy.get('[data-test="product-sort-container"]').should('be.visible').select("za")
        // cy.get('[data-test="inventory-item-name"').first().should("have.text", "Test.allTheThings() T-Shirt (Red)")
        // cy.get('[data-test="inventory-item-name"').last().should("have.text", "Sauce Labs Backpack")
    })

    it('sould sort inventory items by price from low to high', () => {
        cy.fixture('invnetory').then((invnetory) => {
            const sortingOption = invnetory.sortingOptions.LowToHigh
            InventoryPage.sortItemsBy(sortingOption)
        })

        // InventoryPage.inventoryItemPrice().then(($prices) => {
        //     const prices = $prices
        //     .map((el) => {
        //         return parseFloat(Cypress.$(el).text().replace("$", "").trim())
        //     })
        //     .get()

        //     const sortedPrices = [...prices].sort((a, b) => a - b)

        //     expect(prices).to.deep.equal(sortedPrices)
        // })
        InventoryPage.assertSortedPrices()
    })

    it('should increase the number of items in the cart after clicking add to cart button', () => {
        InventoryPage.bikeLightsItem().should('be.visible').click()
        InventoryPage.shoppingCartBadge().should('be.visible').and('have.text', '1')
        InventoryPage.onesieItem().should('be.visible').click()
        InventoryPage.shoppingCartBadge().should('be.visible').and('have.text', '2')

        // cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
        // cy.get('[data-test="shopping-cart-badge"]').should('be.visible').and('have.text', '1')
        // cy.get('[data-test="add-to-cart-sauce-labs-onesie"]').should('be.visible').click()
        // cy.get('[data-test="shopping-cart-badge"]').should('be.visible').and('have.text', '2')
    })

    it('should decrease the number of items in the cart after clicking add to cart button on an already added item', () => {
        InventoryPage.bikeLightsItem().should('be.visible').click()
        InventoryPage.shoppingCartBadge().should('be.visible').and('have.text', '1')
        InventoryPage.onesieItem().should('be.visible').click()
        InventoryPage.shoppingCartBadge().should('be.visible').and('have.text', '2')
        InventoryPage.removeBikeLightButton().should('be.visible').click()
        InventoryPage.shoppingCartBadge().should('be.visible').and('have.text', '1')
        
        // cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()
        // cy.get('[data-test="add-to-cart-sauce-labs-onesie"]').should('be.visible').click()
        // cy.get('[data-test="shopping-cart-badge"]').should('be.visible').and('have.text', '2')
        // cy.get('[data-test="remove-sauce-labs-bike-light"]').click()
        // cy.get('[data-test="shopping-cart-badge"]').should('be.visible').and('have.text', '1')
        
    })
})
