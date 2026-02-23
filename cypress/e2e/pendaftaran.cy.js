describe('belajar sendiri', () => {

  it('skenario mahasiwa  baru login, daftar gratis ', () => {


    cy.visit('http://127.0.0.1:8000/login')

    cy.get('input[name="username"]').type('2441760003')
    cy.get('input[name="password"]').type('12345{enter}')
    cy.contains('OK').click();

    cy.url().should('include', 'http://127.0.0.1:8000/mahasiswa/dashboard')

    cy.contains('Pendaftaran').click({force: true})
    cy.url().should('include', 'http://127.0.0.1:8000/mahasiswa/pendaftaran')

    cy.contains('Pendaftaran Gratis').click({force: true})
    cy.url().should('include', 'http://127.0.0.1:8000/mahasiswa/pendaftaran/baru')
 

    cy.get('input[name="nama"]').type('Muhammad Rizky Fauzi')
    cy.get('input[name="nik"]').type('123456789')
    cy.get('input[name="wa"]').type('8765432190')
    cy.get('textarea').eq(0).type('Bekasi')
    cy.get('textarea').eq(1).type('bali sanaan dikit')

    cy.get('input[name="prodi"]').type('sisfor')
    cy.get('select[id="jurusan"]').select(1)  //mau pakai id atau name sama sama bisa
    cy.get('select[name="kampus"]').select(1) //mau pakai id atau name sama sama bisa

    cy.get('input[type="file"]').eq(0).selectFile('cypress/fixtures/ayam.jpg', { force: true });
    cy.get('input[type="file"]').eq(1).selectFile('cypress/fixtures/patu.jpg', { force: true });
    cy.get('input[type="file"]').eq(2).selectFile('cypress/fixtures/surat.jpg', { force: true });

    cy.contains('Submit Registration').click()



   

  })
})