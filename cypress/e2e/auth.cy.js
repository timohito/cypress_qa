import * as data from "../helpers/default_data.json"

describe('auth_tests', function () {
    it('auth_positive', function () {
        cy.visit('https://login.qa.studio/');
        cy.get('#form > .header').contains('Форма логина');
        cy.get('#mail').type(data.login);
        cy.get('#pass').type(data.password);
        cy.get('#loginButton').click();
        cy.get('#messageHeader').contains('Авторизация прошла успешно');
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');
    })

    it('forgot_password', function () {
        cy.visit('https://login.qa.studio/');
        cy.get('#forgotEmailButton').should('be.visible').click();
        cy.get('#forgotForm > .header').contains('Восстановите пароль');
        cy.get('#mailForgot').type('german@dolnikov.ru');
        cy.get('#restoreEmailButton').should('be.visible').click();
        cy.get('#messageHeader').contains('Успешно отправили пароль на e-mail');
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');
    })

    it('auth_negative_password', function () {
        cy.visit('https://login.qa.studio/');
        cy.get('#form > .header').contains('Форма логина');
        cy.get('#mail').type(data.login);
        cy.get('#pass').type('iLoveqastudi2o1');
        cy.get('#loginButton').click();
        cy.get('#messageHeader').contains('Такого логина или пароля нет');
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');
    })

    it('auth_negative_login', function () {
        cy.visit('https://login.qa.studio/');
        cy.get('#form > .header').contains('Форма логина');
        cy.get('#mail').type('germann@dolnikov.ru');
        cy.get('#pass').type(data.password);
        cy.get('#loginButton').click();
        cy.get('#messageHeader').contains('Такого логина или пароля нет');
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');
    })
    
    it('auth_negative_validation_login', function () {
        cy.visit('https://login.qa.studio/');
        cy.get('#form > .header').contains('Форма логина');
        cy.get('#mail').type('germandolnikov.ru');
        cy.get('#pass').type(data.password);
        cy.get('#loginButton').click();
        cy.get('#messageHeader').contains('Нужно исправить проблему валидации');
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');
    })

    it('auth_register', function () {
        cy.visit('https://login.qa.studio/');
        cy.get('#form > .header').contains('Форма логина');
        cy.get('#mail').type('GerMan@Dolnikov.ru');
        cy.get('#pass').type(data.password);
        cy.get('#loginButton').click();
        cy.get('#messageHeader').contains('Авторизация прошла успешно');
        cy.get('#exitMessageButton > .exitIcon').should('be.visible');
    })
})