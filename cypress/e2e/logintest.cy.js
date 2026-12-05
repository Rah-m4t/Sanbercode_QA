import loginpage from "../support/loginpage"
import logindata from "../fixtures/logindata.json"

describe('verifikasi fungsi login', () => {
  it('TC_LOGIN_001-Login menggunakan username dan password valid', () => {
    loginpage.masukhalamanlogin()
    loginpage.masukanusername(logindata.usenamevalid)
    loginpage.masukanpassword(logindata.passwordvalid)
    loginpage.kliktombollogin()
    loginpage.verivikasi()
  })
    it('TC_LOGIN_002-Login menggunakan username dan password tidak valid', () => {
    loginpage.masukhalamanlogin()
    loginpage.masukanusername(logindata.usernamesalah)
    loginpage.masukanpassword(logindata.passwordsalah)
    loginpage.kliktombollogin()
    loginpage.verivikasierror()
    
    })
    it('TC_LOGIN_003-Login menggunakan username tidak valid dan password valid', () => {
    loginpage.masukhalamanlogin()
    loginpage.masukanusername(logindata.usernamesalah)
    loginpage.masukanpassword(logindata.passwordvalid)
    loginpage.kliktombollogin()
    loginpage.verivikasierror()
    
    })
    it('TC_LOGIN_004-Login menggunakan username valid dan password tidak valid', () => {
    loginpage.masukhalamanlogin()
    loginpage.masukanusername(logindata.usenamevalid)
    loginpage.masukanpassword(logindata.passwordsalah)
    loginpage.kliktombollogin()
    loginpage.verivikasierror()
    
    })
    it('TC_LOGIN_005-Login menggunakan username kosong', () => {
    loginpage.masukhalamanlogin()
    loginpage.masukanpassword(logindata.passwordvalid)
    loginpage.kliktombollogin()
    loginpage.verivikasierror2() 
  })
    it('TC_LOGIN_006-Login menggunakan password kosong', () => {
    loginpage.masukhalamanlogin()
    loginpage.masukanusername(logindata.usenamevalid)
    loginpage.kliktombollogin()
    loginpage.verivikasierror3() 
  })
  it('TC_LOGIN_007-Login menggunakan username dan password kosong', () => {
    loginpage.masukhalamanlogin()
    loginpage.kliktombollogin()
    loginpage.verivikasierror3() 
  })
  it('TC_LOGIN_008-Membuka halaman Forgot Password', () => {
    loginpage.masukhalamanlogin()
    loginpage.klikforgotpassword()
    loginpage.resetpassword() 
  })
})