describe("Screenshot Test", () => {
  it("Teeb Twitchi avalehest ekraanipildi", () => {
    // Avab Twitchi
    cy.visit("https://www.twitch.tv");

    // Salvestab hetkeolukorra pildina
    cy.screenshot("twitch-homepage");
  });
});
