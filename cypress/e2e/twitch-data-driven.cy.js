const searches = ["Minecraft", "Valorant", "Counter-Strike"];

describe("Data Driven Search Tests", () => {
  searches.forEach((game) => {
    it(`Kontrollib otsingut: ${game}`, () => {
      // Avab Twitchi
      cy.visit("https://www.twitch.tv");

      // Sisestab otsingusse mängu nime
      cy.get("input").first().type(`${game}{enter}`);

      // Kontrollib, et otsinguleht avanes
      cy.url().should("include", "search");
    });
  });
});
