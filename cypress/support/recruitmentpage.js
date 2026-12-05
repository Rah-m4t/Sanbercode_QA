class recruitmentpage {
    openRecruitment() {
        cy.contains('a', 'Recruitment').click();
    }

    openCandidates() {
        cy.contains('a', 'Candidates').click();
    }

    openVacancies() {
        cy.contains('a', 'Vacancies').click();
    }

    clickAdd() {
        cy.contains('button', 'Add').click();
    }

    fillCandidate(first, middle, last) {
        cy.get('[name="firstName"]').clear().type(first);
        cy.get('[name="middleName"]').clear().type(middle);
        cy.get('[name="lastName"]').clear().type(last);
    }

    save() {
        cy.contains('button', 'Save').click();
    }

    searchCandidate(name) {
        cy.get('.oxd-input').eq(1).clear().type(name);
        cy.contains('button', 'Search').click();
    }

    resetSearch() {
        cy.contains('button', 'Reset').click();
    }

    verifySuccess() {
        cy.contains('Successfully Saved').should('be.visible');
    }
}

export default new recruitmentpage;