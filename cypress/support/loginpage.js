class loginpage {
    masukhalamanlogin(){
     cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    }
    masukanusername(nama){
        cy.get('input[name="username"]').type(nama);
    }
    masukanpassword(password){
        cy.get('input[name="password"]').type(password);
    }
    kliktombollogin(){
        cy.get('button[type="submit"]').click();
    }
    klikforgotpassword(){
        cy.contains('Forgot your password?').click();
    }
    resetpassword(){
        cy.contains('Reset Password').should('be.visible');
    }
    verivikasi(){
        cy.url().should('include', '/dashboard');
    }
    verivikasierror(){
        cy.contains('Invalid credentials').should('be.visible');
    }
    verivikasierror2(){
       cy.get('input[name="username"]').parent()
         .parent()
         .find('.oxd-input-field-error-message')
         .should('be.visible');
    }
    verivikasierror3(){
        cy.contains('Required').should('be.visible');
    }
}
export default new loginpage()