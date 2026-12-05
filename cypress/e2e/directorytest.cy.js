import directorypage from "../support/directorypage"
import loginpage from "../support/loginpage"
import logindata from "../fixtures/logindata.json"



describe('verifikasi fungsi menu directory', () => {

    beforeEach(() => {
    loginpage.masukhalamanlogin()
    loginpage.masukanusername(logindata.usenamevalid)
    loginpage.masukanpassword(logindata.passwordvalid)
    loginpage.kliktombollogin()
    directorypage.bukamenudirectory();
    
    });

    it('TC_DIR_001 - Membuka menu Directory', () => {
        directorypage.verifyTitle()
    })
    it("TC_DIR_002 - Cari Karyawan berdasar nama", () => {
        directorypage.carikaryawan("Budi Kartiko");
        directorypage.klikcari;
        directorypage.verivikasi;
    }); 
    it("TC_DIR_003 - Search Invalid Employee", () => {
        directorypage.carikaryawan("XYZInvalid123");

        cy.contains("No Records Found")
          .should("be.visible");
    });
    it("TC_DIR_004 - Cari Karyawan berdasar Job Title", () => {
        directorypage.cariJobTitle("Finance Manager");
        directorypage.klikcari;
        directorypage.verivikasi;

    });
    it("TC_DIR_005 - Cari Karyawan berdasar lokasi", () => {
        directorypage.cariLocation("Nevada");
        directorypage.klikcari;
        directorypage.verivikasi;

    });

})