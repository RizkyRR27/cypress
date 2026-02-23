describe('Pengujian E2E - PBLTOEIC', () => {

  it('Skenario: Login, Navigasi, dan Upload Jadwal', () => {
    // 1. Kunjungi halaman login
    cy.visit('http://127.0.0.1:8000/login');

    // 2. Proses Login
    cy.get('input[name="username"]').type('adminupa');
    // Perbaikan: {enter} harus masuk di dalam string .type()
    cy.get('input[name="password"]').type('12345{enter}');

    // 3. Menangani Pop-up "Login Berhasil" (SweetAlert)
    cy.get('.swal2-confirm')
      .should('be.visible')
      .click();

    // 4. Validasi Dashboard
    cy.url().should('include', '/admin/dashboard');

    // 5. Navigasi ke Menu Jadwal
    cy.contains('Jadwal').click({force: true});

    // 6. Klik Tambah Jadwal
    cy.contains('Tambah Jadwal').click({force: true});

    // 7. Isi Form Informasi
    cy.get('input[name="informasi"]').type('UKT Semester Ganjil');

    cy.contains('Unggah Berkas').click();

    // 8. Proses Upload File PDF
    // Pastikan file ada di folder cypress/fixtures/
    cy.get('input[type="file"]').selectFile('cypress/fixtures/bismillah.pdf', { force: true });

    // 9. Simpan Data (Opsional)
    cy.contains('Simpan').click();

    // 10. Pause untuk melihat hasil akhir
    cy.pause();
  });

});