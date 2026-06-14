Cypress.on("uncaught:exception", (err, runnable) => {
  return false;
});

describe("Twitch", () => {
  it("Twitch laeb lahti", () => {
    cy.visit("https://www.twitch.tv");
    
    // Kontrollib, et lehe URL sisaldab twitch.tv
    cy.url().should("include", "twitch.tv");
    
    // Kontrollib, et lehe põhisisu on nähtav
    cy.get("body").should("be.visible");
    
    // Kontrollib, et navigeerimis- või põhikonteiner on laaditud
    cy.get("nav, [role='navigation']", { timeout: 10000 }).should("exist");
  });

  it("Kontrollib, et lehe pealkiri on õige", () => {
    cy.visit("https://www.twitch.tv");
    
    // Kontrollib, et lehe pealkiri sisaldab Twitch
    cy.title().should("include", "Twitch");
  });

  it("Kontrollib, et küpsiste modaal käsitletakse, kui see on olemas", () => {
    cy.visit("https://www.twitch.tv");
    
    // Üritab leida ja klõpsata küpsiste modaalil, kui see on olemas
    cy.get("body").then(($body) => {
      const acceptButton = $body.find('button:contains("Accept")');
      if (acceptButton.length > 0) {
        cy.wrap(acceptButton).first().click({ force: true });
        cy.wait(500);
      }
    });
    
    // Kontrollib, et pärast küpsiste modaaliga tegelemist on URL endiselt õige
    cy.url().should("include", "twitch.tv");
  });

  it("Should display the search functionality", () => {
    cy.visit("https://www.twitch.tv");
    
    // Kontrollib, et otsinguvälja olemasolu ja nähtavus
    cy.get("input[placeholder*='Search'], [aria-label*='Search']", { timeout: 10000 })
      .should("exist")
      .and("be.visible");
  });
});
