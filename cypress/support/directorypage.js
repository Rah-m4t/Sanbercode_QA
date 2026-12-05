class directorypage {
   
  openDirectory() {
        cy.contains('span', 'Directory').click();
    }

    verifyDirectory() {
        cy.contains('h6', 'Directory').should('be.visible');
    }

    searchEmployee(name) {
        cy.get('input[placeholder="Type for hints..."]').clear().type(name);
        cy.contains('button', 'Search').click();
    }

    searchEmpty() {
        cy.contains('button', 'Search').click();
    }

    resetSearch() {
        cy.contains('button', 'Reset').click();
    }

    verifyNoRecord() {
        cy.contains('No Records Found').should('be.visible');
    }

  }

export default new directorypage()