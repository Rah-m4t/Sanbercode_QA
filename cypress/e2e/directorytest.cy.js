import directorypage from "../support/directorypage"
import loginpage from "../support/loginpage"
import logindata from "../fixtures/logindata.json"



describe('verifikasi fungsi menu directory', () => {

    beforeEach(() => {
    loginpage.masukhalamanlogin()
    loginpage.masukanusername(logindata.usenamevalid)
    loginpage.masukanpassword(logindata.passwordvalid)
    loginpage.kliktombollogin()
    
    directorypage.openDirectory();
    
    });

    it('TC_DIR_001 - Verify Directory Page', () => {
        directorypage.openDirectory();
    });

    it('TC_DIR_002 - Verify Search Button', () => {
        cy.contains('button', 'Search').should('be.visible');
    });

    it('TC_DIR_003 - Verify Reset Button', () => {
        cy.contains('button', 'Reset').should('be.visible');
    });

    it('TC_DIR_004 - Verify Employee Name Input', () => {
        cy.get('input[placeholder="Type for hints..."]').should('be.visible');
    });

    it('TC_DIR_005 - Search Existing Employee', () => {
        directorypage.searchEmployee('Budi Santoso');
        //cy.contains('Required').should('be.visible');
    });

    it('TC_DIR_006 - Search Invalid Employee', () => {
        directorypage.searchEmployee('InvalidEmployee999');
        directorypage.verifyNoRecord();
    });

    it('TC_DIR_007 - Search Empty Data', () => {
        directorypage.searchEmpty();
         cy.contains("No Records Found").should("be.visible");
    });

    it('TC_DIR_008 - Verify Directory Heading', () => {
        cy.contains('h6', 'Directory').should('be.visible');
    });

    it('TC_DIR_009 - Verify Search Employee Input', () => {
        cy.get('input[placeholder="Type for hints..."]')
            .type('Linda Anderson')
            .should('have.value', 'Linda Anderson');
    });
})