class Navigation {
    goToLoginPage() {
        cy.visit('/');
    }

    verifyUrlContains(expectedUrl) {
        cy.url().should('include', expectedUrl);
    }
}

export default new Navigation();
