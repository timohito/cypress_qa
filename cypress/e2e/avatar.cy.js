
describe('pokemon_tests', function () {

    it('purchase_avatar', function () {
        cy.visit('https://pokemonbattle.ru/');
        cy.get('#k_email').type('USER_LOGIN');
        cy.get('#k_password').type('USER_PASSWORD');
        cy.get('.MuiButton-root').click();
        cy.get('.style_1_heading_38_400_pokemon_classic').should('be.visible').contains('Покемоны');
        cy.get('.header_card_trainer').click();
        cy.get('.single_page_body_content_title_text').contains('Тренер');
        cy.get('[data-qa="shop"]').click();
        cy.get('.available > button').first().click();
        cy.get('.card_number').type('4620869113632996');                     // вводим номер карты
        cy.get('.card_csv').type('125');                             // вводим CVV карты
        cy.get('.card_date').type('1226');                           // вводим срок действия карты
        cy.get('.card_name').type('NAME');                           // вводим имя владельца действия карты
        cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click();     // нажимаем кнопку Оплатить
        cy.get('.threeds_number').type('56456');                            // вводим код подтверждения СМС
        cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click();   // нажимаем кнопку Оплатить
        cy.contains('Покупка прошла успешно').should('be.visible');     // проверяем наличие и видимость сообщения об успешной покупке
    })
 }) 