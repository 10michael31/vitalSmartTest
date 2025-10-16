// https://docs.cypress.io/api/introduction/api.html

//This is where you would write a test


//Step 1. Install Yarn using homebrew (I usually dont develop on my macbook)

//Step 2. Build the project using yarn install to get dependencies etc

//Step 3. serve project to put it up on my local host 8080 port

//Step 4. View the QA test intro page, read the description and open the test page itself

//Step 5. Revisit the cypress documentation to see how to access the page of interest
//(slightly different as using cypress its already aware of where i am versus putting in th whole url)

//Step 6. Understand cy. get/visit/type whereas in other frameworks using java i would have to explicitly declare
//an object to hold my web elements( For example WebElement NameTextBox=driver.findElementByClass('uk-input'));

//Step 7. Get all the classes for the fields on the test page, and add them to my cy.get calls

//Step 8. Go back and use the '.should('contain',xxxxxx) to validate non modififiable fields

//Step 9. ReOrder tests to make more logical sense i.e. check the title page before trying to fill out forms

//Step 10. Go back and see how to select an option from a dropdown list; then modify the select cy.get call

//Step 10. Run yarn test:e2e command to see if the test actually works

//Step 11. It worked but i had to add in a .clear() for the name box as it was already populated

//Step 12. I had to change the submit button click to use a 'get' form instead of a the submit button text because it wasnt seeing it
// after


describe('Post Resource', () => {
  it('Vital Form Test', () => {
    cy.visit('/#/test')

    cy.get('legend.uk-legend').should('contain', 'Sign Up for a course')

    cy.get('input.uk-input').clear()
    cy.get('input.uk-input').type('Michael Test')

    cy.get('select.uk-select').select('Course 1')

    cy.get('textarea.uk-textarea').type('Text area testing for vital smarts qa')

    cy.get('input.uk-checkbox').click()

    cy.get('form').submit()

    cy.url().should('include', '/home?#')


  })
})