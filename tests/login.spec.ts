import loginData from "../test-data/login.json";
import { test, expect } from "../src/fixtures/TestFixture";


test(`Verify login with valid username and password ${loginData.validUser}`, { tag: ['@smoke'] }, async ({ homePage, loginPage }) => {
    await homePage.acceptCookies();
    await homePage.clickOnUserLogo();
    await loginPage.setLogin(loginData.validUser.email, loginData.validUser.password);
})


test(`Verify login with invalid credential ${loginData.invalidLogin}`, async ({ homePage, loginPage }) => {
    await homePage.acceptCookies();
    await homePage.clickOnUserLogo();
    await loginPage.setLogin(loginData.invalidLogin.email, loginData.invalidLogin.password);
    expect(await loginPage.loginErrorMessageValidation()).toBe(true);
})