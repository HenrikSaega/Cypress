describe("Custom Command Test", () => {
  it("Kasutab loodud custom commandit", () => {
    // Kasutab meie enda loodud käsku
    cy.openTwitch();

    // Kontrollib, et Twitch laadis edukalt
    cy.url().should("include", "twitch.tv");
  });
});
