import registerForm from "../../../pages/registerForm";

import * as assert from 'assert'
const colors = {
    errors: 'rgb(220, 53, 69)'
};

describe('Enviando uma imagem com inputs inválidos', () => {
    const input = {
        title: '',
        img: ''
    };

    it('Eu estou na pagina de registro da imagem', () => {
        cy.visit('/');
    });

    it(`Quando eu digitar ${input.title} no titulo`, () => {
        registerForm.typeTitle(input.title);
    });

    it(`Quando eu digitar ${input.title} na img`, () => {
        registerForm.typUrl(input.img);
    });

    it(`Eu clico no botao de submit`, () => {
        registerForm.clickBtnSubmit();
    });

    it(`Eu preciso ver Please type a title for the image mensagem em baixo do input`, () => {
        registerForm.elements.titleFeedback().should('contains.text',
            'Please type a title for the image.');
    });

    it(`Eu preciso ver Please type a valid URL mensagem em baixo do input`, () => {
        registerForm.elements.urlFeedback().should('contains.text',
            'Please type a valid URL');
    });

    it(`Eu preciso ver Please um icone de exclamação ao lado dos input`, () => {
        registerForm.elements.titleInput().should(([element]) => {
            const styles = window.getComputedStyle(element);
            const border = styles.getPropertyValue('border-right-color');
            cy.expect(border).to.equal(colors.errors)
        });
    });
});