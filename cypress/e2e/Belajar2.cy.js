describe('Misi Penyerangan Web Sauce Demo - Final Boss', () => {

  // PERISAI: Wajib ada biar Cypress gak mati kutu lihat web rusak
  Cypress.on('uncaught:exception', () => false)

  it('Minimal pindah halaman lah!', () => {
    cy.visit('https://sauce-demo.myshopify.com/')

    // 1. Alur Belanja (Wajib biar cookies-nya keisi)
    cy.contains('Catalog').click()
    cy.contains('Bronze sandals').click()
    cy.contains('Add to Cart').click()

// 2. Tunggu sebentar biar proses 'Add' selesai di background
cy.wait(2000)

// 3. JANGAN langsung ke /checkout. Kita mampir ke /cart dulu
// Ini gunanya biar website nge-load session belanjaan kamu
cy.visit('https://sauce-demo.myshopify.com/cart').wait(2000)

cy.get('textarea[name="note"]').type('pakai bubble warpper ya')

// 5. Nah, baru dari halaman /cart ini kita klik tombol Checkout
// Biasanya tombol di halaman ini lebih 'sehat' daripada tombol di drawer samping
cy.get('input[name="checkout"], button[name="checkout"]').first().click({ force: true })

cy.get('input[name="email"]').type('rizky@gmail.com')
cy.get('select[name="countryCode"]').select('Indonesia')
cy.get('input[name="firstName"]').eq(0).type('Rizky')
cy.get('input[name="lastName"]').eq(0).type('Rizky')
// cy.get('input[name="lastName"]:visible')
//   .type('Rahim', { force: true })
cy.get('input[name="company"]:visible').type('Politeknik Negeri Malang', { force: true })
cy.get('input[name="address1"]:visible').type('jl Soekarno Hatta', { force: true })
cy.get('input[name="city"]:visible').type('Malang', { force: true })

cy.get('select[name="zone"]').select('East Java', { force: true })
cy.get('input[name="postalCode"]:visible').type('65141', { force: true })
cy.get('input[name="phone"]:visible').type('081234567890', { force: true })

cy.get('input[type="checkbox"]').check({ force: true })

cy.get('#number').type('4242424242424242', { force: true, delay: 30 })

// 2. Isi Expiration Date
cy.get('#expiry').type('1228', { force: true })

cy.get('#verification_value')
  .scrollIntoView() // Pastikan layarnya geser ke kotak ini
  .should('be.visible')
  .type('123', { force: true });
  })
})