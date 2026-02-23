describe ("ini lagi nyoba again n again", () => {
    it("buka web lagi", () => {
        cy.visit ("https://example.cypress.io")

        //cy.contains('hype') //kalau nulis hype aja gak bakalan ketemu
        cy.contains('type').click() //harus lengkap kaya gini

         cy.url().should('include', '/commands/actions')

          cy.get('.action-email').type('fake@email.com')
           cy.get('.action-email').should('have.value', 'fake@email.com')

          
    })
})