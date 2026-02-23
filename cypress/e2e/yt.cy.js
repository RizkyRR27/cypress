describe(' belajar lagi', () => {


  it('ytytytyt', () => {


    cy.visit('https://www.youtube.com/')

    cy.get('input[name="search_query"]').type('civic ferio{enter}')

    cy.get('a#video-title').eq(5).click().wait(10000)
  })
})