// describe('Login', () => {
//     beforeEach(() => {
//         cy.visit('https://corporativo.prefeituravirtual.app.br/autenticacao');
//     });

//     it('Login com credenciais invalidas', () => {
//         cy.intercept(
//             'POST',
//             'https://api.corporativo.prefeituravirtual.app.br/api/login')
//             .as('login');

//         cy.get('input[name="login')
//             .type("teste@gmail.com");

//         cy.get('input[name="senha').type("1234567");
//         cy.get('button[type="submit').click();
//         cy.wait('@login').then((interception) => {
//             expect(interception.response.statusCode).to.eq(400);
//         });
//         cy.get('.Toastify__toast-body div').should('be.visible')
//             .and('contain', 'Login ou senha inválido');
//     });

//     it('Mostra um alerta de erro quando o servidor falha no login', () => {
//         cy.intercept(
//             'POST',
//             'https://api.corporativo.prefeituravirtual.app.br/api/login',
//             { statusCode: 500 }).as('serverError');
//         cy.get('input[name="login')
//             .type("teste@gmail.com");
//         cy.get('input[name="senha').type("1234567");
//         cy.get('button[type="submit').click();
//         cy.wait('@serverError')
//         cy.get('.Toastify__toast-body div').should('be.visible')
//         .and('have.text',
//             'Não foi possível realizar o login no momento, tente novamente mais tarde.');
//     });
// });