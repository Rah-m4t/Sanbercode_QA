import recruitmentpage from '../support/recruitmentpage';
import loginpage from '../support/loginpage';
import logindata from "../fixtures/logindata.json"

describe('OrangeHRM Recruitment Automation', () => {


    const candidate = {
        first: 'John',
        middle: 'Test',
        last: 'Automation'
    };

    beforeEach(() => {
        loginpage.masukhalamanlogin()
        loginpage.masukanusername(logindata.usenamevalid)
        loginpage.masukanpassword(logindata.passwordvalid)
        loginpage.kliktombollogin()

        recruitmentpage.openRecruitment();    
    });

    
    it('TC_REC_001-Open Recruitment Menu', () => {
        cy.contains('h6', 'Recruitment').should('be.visible');
    });

    
    it('TC_REC_002-Open Candidates Menu', () => {
        recruitmentpage.openCandidates();
        cy.contains('h5', 'Candidates').should('be.visible');
    });

    
    it('TC_REC_003-Add New Candidate', () => {
        recruitmentpage.openCandidates();
        recruitmentpage.clickAdd();

        recruitmentpage.fillCandidate(
            candidate.first,
            candidate.middle,
            candidate.last
        );

        recruitmentpage.save();
        recruitmentpage.verifySuccess();
    });

    
    it('TC_REC_004-Validation First Name Required', () => {
        recruitmentpage.openCandidates();
        recruitmentpage.clickAdd();

        cy.get('[name="lastName"]').type('Automation');
        recruitmentpage.save();

        cy.contains('Required').should('be.visible');
    });

    
    it('TC_REC_005-Validation Last Name Required', () => {
        recruitmentpage.openCandidates();
        recruitmentpage.clickAdd();

        cy.get('[name="firstName"]').type('John');
        recruitmentpage.save();

        cy.contains('Required').should('be.visible');
    });

    
    it('TC_REC_006-Search Candidate', () => {
        recruitmentpage.openCandidates();

        recruitmentpage.searchCandidate('John');

        cy.contains('John').should('be.visible');
    });

    
    it('TC_REC_007-Reset Search Candidate', () => {
        recruitmentpage.openCandidates();

        recruitmentpage.searchCandidate('John');
        recruitmentpage.resetSearch();

        cy.get('.oxd-input').eq(1).should('have.value', '');
    });

    
   it('TC_REC_007 =View Candidate Details', () => {
        recruitment.openCandidates();

        recruitment.searchCandidate('John');

        cy.get('.oxd-table-body .oxd-table-row')
            .first()
            .click();

        cy.contains('h6', 'Candidate Details').should('be.visible');
    });

    
});