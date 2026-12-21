import { HomePage } from "../pages/HomePage";
import { ForgotPasswordPage } from "../pages/ForgotPasswordPage";
import { LoginPage } from "../pages/LoginPage";
import { SelfRegisterPage } from "../pages/SelfRegisterPage";
import { ShopPage } from "../pages/ShopPage";
import { ProductCategoryPage } from "../pages/ProductCategoryPage";
import { CheckoutPage } from "../pages/CheckoutPage";
import { test as base, expect } from "./BaseFixture";


type TestFixture = {
    homePage: HomePage;
    forgotPasswordPage: ForgotPasswordPage;
    selfRegisterPage: SelfRegisterPage;
    loginPage: LoginPage;
    shopPage: ShopPage;
    productCategoryPage: ProductCategoryPage;
    checkoutPage: CheckoutPage;
}

export const test = base.extend<TestFixture>({
    homePage: async ({ page }, use) => {
        await use(new HomePage(page));
    },

    forgotPasswordPage: async ({ page }, use) => {
        await use(new ForgotPasswordPage(page));
    },

    selfRegisterPage: async ({ page }, use) => {
        await use(new SelfRegisterPage(page));
    },

    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    shopPage: async ({ page }, use) => {
        await use(new ShopPage(page));
    },

    productCategoryPage: async ({ page }, use) => {
        await use(new ProductCategoryPage(page));
    },

    checkoutPage: async ({ page }, use) => {
        await use(new CheckoutPage(page));
    },

})

export { expect };

