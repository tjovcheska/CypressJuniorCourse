class InventoryPage {
    inventoryItem = () => cy.get('[data-test="inventory-item"')
    itemsSortingDropdown = () => cy.get('[data-test="product-sort-container"]')
    inventoryItemName = () => cy.get('[data-test="inventory-item-name"')
    bikeLightsItem = () => cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]')
    onesieItem = () => cy.get('[data-test="add-to-cart-sauce-labs-onesie"]')
    shoppingCartBadge = () => cy.get('[data-test="shopping-cart-badge"]')
    removeBikeLightButton = () => cy.get('[data-test="remove-sauce-labs-bike-light"]')
    inventoryItemPrice = () => cy.get('[data-test="inventory-item-price"]')
    shoppingCartLink = () => cy.get('[data-test="shopping-cart-link"]')
    checkoutButton = () => cy.get('[data-test="checkout"]')

    assertNumberOfItems(expectedNumber) {
        this.inventoryItem()
            .should('be.visible')
            .should('have.length', expectedNumber)
    }

    sortItemsBy(option) {
        this.itemsSortingDropdown().should('be.visible').select(option)
    }

    getSortedCopyOfArray(array) {
        return [...array].sort((a, b) => a - b)
    }

    assertSortedPrices() {
        let prices = []
        this.inventoryItemPrice()
        .each(($el) => {
            prices.push(parseFloat($el.text().replace("$", "")))
        })
        .then(($prices) => {
            const sortedPrices = [...prices].sort((a, b) => a - b)
            expect(prices).to.deep.equal(sortedPrices)
        })
    }

}

export default new InventoryPage();
