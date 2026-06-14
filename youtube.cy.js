describe('YouTube', () => { 
    it('Laeb Youtube kodulehe lahti', () => {
        cy.visit('https://www.youtube.com')
    })

    it("Kontrollib kategooriate nuppude kuvamist ja nende peale vajutamist", () => {

        // Kontrollib, et kategooriate nuppude elemendid oleksid nähtavad
        cy.get('yt-chip-cloud-chip-renderer').should('be.visible')
        cy.get('yt-chip-cloud-chip-renderer').click()

        // Kontrollib, et kategooriate nuppude arv on suurem kui 5
        cy.get("yt-chip-cloud-chip-renderer").should("have.length.greaterThan", 5)

        // Vajutab Mängud kategooriale
        cy.get('yt-chip-cloud-chip-renderer').eq(2).click()

        // Kontrollib, et Mängud oleks valitud
        cy.get('yt-chip-cloud-chip-renderer').eq(2).should('have.class', 'iron-selected')

        cy.get('yt-chip-cloud-chip-renderer').should("be.visible")
    })
})