describe("Twitch Dynamic Content Test", () => {
  it("Kontrollib, et otsing muudab lehe sisu", () => {
    // Avab Twitchi avalehe
    cy.visit("https://www.twitch.tv");

    // Leiab otsinguvälja ning sisestab mängu nime
    cy.get("input").first().type("Minecraft{enter}");

    // Kontrollib, et kasutaja suunatakse otsingutulemuste lehele
    cy.url().should("include", "search");
  });
});
