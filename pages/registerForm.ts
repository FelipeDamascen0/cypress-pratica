class RegisterForm{
    elements = {
        titleInput: () => cy.get('#title'),
        titleFeedback: () => cy.get('#titleFeedback'),
        imageUrlInput: () => cy.get('#imageUrl'),
        urlFeedback: () => cy.get('#urlFeedback'),
        submitBtn: () => cy.get('#btnSubmit'),
    };

    typeTitle(text: string){
        if(!text) return;
        this.elements.titleInput().type(text);
    };

    typUrl(text: string){
        if(!text) return;
        this.elements.imageUrlInput().type(text);
    };

    clickBtnSubmit(){
        this.elements.submitBtn().click();
    };

    titleFeedback(){
        this.elements.titleFeedback().should("contain.text", 
            "Please type a title for the image.");
    };

    imgUrlFeedback(){
        // this.elements.urlFeedback().should(element => {
        //     debugger
        // }); posso debugar e ve os valores por exemplo do id urlFeedback
        this.elements.titleFeedback().should("contain.text", 
            "Please type a valid URL");
    };
}

export default new RegisterForm();