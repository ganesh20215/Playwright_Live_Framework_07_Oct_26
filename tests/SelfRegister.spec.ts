import accountCreation from "../test-data/account-creation.json";
import { test, expect } from "../src/fixtures/TestFixture";


test(`Verify onboarding on campus coffee new application`,{tag : ['@smoke']}, async ({ homePage, loginPage, selfRegisterPage }) => {
    await homePage.acceptCookies();
    await homePage.clickOnUserLogo();
    await loginPage.clickOnCreateAccountLink();
    await selfRegisterPage.createAccount(accountCreation.validAccountCreation.password);
});
