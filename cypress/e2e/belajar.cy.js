describe('belajar dri hris', () => {
  it('passes', () => {


    cy.visit('https://rahulshettyacademy.com/AutomationPractice/')

    cy.get('input[name="radioButton"]').eq(1).check()
    
    // 1. Ketik kata kunci di kotak autocomplete (berdasarkan ID dari gambar image_dce4d4.png)
    cy.get('#autocomplete').type('ger');

    // 2. Cari pilihan yang muncul di daftar saran dan klik
    // Biasanya daftar saran muncul dalam class .ui-menu-item
    cy.get('.ui-menu-item').contains('Germany').click();

    // 3. Validasi apakah nilai sudah benar-benar terisi
    cy.get('#autocomplete').should('have.value', 'Germany');

    cy.get('select').select('Option2')
    cy.get('input[type="checkBox"]').eq(2).check()
    cy.get('input[name="enter-name"]').type('Muhammad Rizky Fauzi')
    cy.contains('Confirm').click()
    
     // Menghapus atribut target agar terbuka di halaman yang sama
    cy.get('#opentab').invoke('removeAttr', 'target').click().wait(5000)
    // Validasi apakah URL sudah berpindah ke domain yang baru
    cy.url().should('include', 'qaclickacademy'); 

    cy.go('back');

    cy.get('input[name="show-hide"]').type('Muhammad Rizky Fauzi')
    cy.contains('Hide').click()
    cy.contains('Show').click()
  

    cy.get('.tableFixHead').scrollTo('bottom');


    // 1. Paksa elemen pembungkus menu untuk muncul
    cy.get('.mouse-hover-content').invoke('show');
    // 2. Sekarang menu "Top" sudah terlihat, silakan klik secara normal
    cy.contains('Reload').click();

   

    
  
})
})