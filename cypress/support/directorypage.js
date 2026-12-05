class directorypage {
    bukamenudirectory(){
     cy.contains("span", "Directory").click()
    }
    verifyTitle() {
        cy.get("h6").should("contain.text", "Directory");
    }
   // verifySearchField() {
     //   cy.get('input[placeholder="Type for hints..."]')
       //   .should("be.visible");
   // }
    carikaryawan(name) {
        cy.get('input[placeholder="Type for hints..."]')
          .clear()
          .type(name);

        cy.get('button[type="submit"]').click();
    }
    cariJobTitle(jobTitle) {
        cy.get(".oxd-select-wrapper")
          .eq(0)
          .click();

        cy.contains(".oxd-select-option", jobTitle)
          .click();
    }
    cariLocation(location) {
        cy.get(".oxd-select-wrapper")
          .eq(0)
          .click();

        cy.contains(".oxd-select-option", location)
          .click();
    }
    verifyJobTitleResult(jobTitle) {
        cy.get(".orangehrm-directory-card")
          .should("be.visible")
          .and("contain.text", jobTitle);
    }

    verivikasi(){
    cy.contains("No Records Found")
          .should("be.visible");
    }     
    klikcari() {
        cy.get(this.searchButton).click();
    }
    klikReset() {
        cy.get(this.resetButton).click();
    }
    }
export default new directorypage()