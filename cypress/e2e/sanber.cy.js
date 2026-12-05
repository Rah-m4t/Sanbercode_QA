describe('verifikasi fungsi login', () => {
  it('TC_LOGIN_001-Login menggunakan username dan password valid', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('input[name="username"]').type('Admin');
    cy.get('input[name="password"]').type('admin123');
    cy.get('button[type="submit"]').click();
    cy.url().should('include', '/dashboard');
  })
// it('TC_LOGIN_002-Login menggunakan username dan password tidak valid', () => {
 //   cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
   // cy.get('input[name="username"]').type('Admin123');
    //cy.get('input[name="password"]').type('adminabc');
    //cy.get('button[type="submit"]').click();
    //cy.contains('Invalid credentials').should('be.visible');
  //})
   //it('TC_LOGIN_003-Login menggunakan username tidak valid dan password valid', () => {
    //cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    //cy.get('input[name="username"]').type('Admin123');
    //cy.get('input[name="password"]').type('admin123');
    //cy.get('button[type="submit"]').click();
    //cy.contains('Invalid credentials').should('be.visible');
   //})
   //it('TC_LOGIN_004-Login menggunakan username valid dan password tidak valid', () => {
    //cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    //cy.get('input[name="username"]').type('Admin');
    //cy.get('input[name="password"]').type('123admin');
    //cy.get('button[type="submit"]').click();
    //cy.contains('Invalid credentials').should('be.visible');
   //})
   //it('TC_LOGIN_005-Login menggunakan username kosong', () => {
    //cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    //cy.get('input[name="password"]').type('admin123');
    //cy.get('button[type="submit"]').click();
    //cy.get('input[name="username"]').parent()
     // .parent()
      //.find('.oxd-input-field-error-message')
      //.should('be.visible');
   //})
    //it('TC_LOGIN_006-Login menggunakan password kosong', () => {
    //cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    //cy.get('input[name="username"]').type('Admin');
    //cy.get('button[type="submit"]').click();
    //cy.contains('Required').should('be.visible');
   //})
   //it('TC_LOGIN_007-Login menggunakan username dan password kosong', () => {
     //cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
     //cy.get('button[type="submit"]').click();
     //cy.contains('Required').should('be.visible');
   //})
   //it('TC_LOGIN_008-Membuka halaman Forgot Password', () => {
    //cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    //cy.contains('Forgot your password?').click();
    //cy.contains('Reset Password').should('be.visible');
    //cy.get('input[name="username"]').should('be.visible');
   //})
   //it('TC_LOGIN_009-Membatalkan reset password', () => {
    //cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    //cy.contains('Forgot your password?').click();
    //cy.contains('Cancel').click();
    //cy.get('input[name="username"]').should('be.visible');
   //})
   //it('TC_LOGIN_010-Memasukan username Admin di menu reset Password', () => {
    //cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    //cy.contains('Forgot your password?').click();
    //cy.get('input[name="username"]').type('Admin');
   //})
   //it('TC_LOGIN_011-Login menggunakan tombol ENTER', () => {
    //cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    //cy.get('input[name="username"]').type('Admin');
    //cy.get('input[name="password"]').type('admin123{enter}');
    //cy.url().should('include', '/dashboard');
    //cy.contains('Dashboard').should('be.visible');
   //})
   //it('TC_LOGIN_012-Password ditampilkan tersembunyi ( tampil karakter dot)', () => {
    //cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    //cy.get('input[name="password"]').type('admin123');
    //cy.get('input[name="password"]').should('have.attr', 'type', 'password');
    //cy.get('input[name="password"]').should('have.value', 'admin123');
   //})
})