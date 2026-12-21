
import { test, expect } from "../src/fixtures/TestFixture";


test(`Verify add to card feature`, async ({ homePage, productCategoryPage, checkoutPage }) => {
    await homePage.acceptCookies();
    await homePage.navigateShopOption();
    await productCategoryPage.purchaseNewArrival();
    expect(await checkoutPage.visibleOfContactInformation()).toBe(true);
})
