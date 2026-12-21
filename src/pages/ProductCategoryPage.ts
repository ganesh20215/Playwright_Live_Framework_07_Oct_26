import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";


export class ProductCategoryPage extends BasePage {

    readonly productNewArrival: Locator;
    readonly addToCard: Locator;
    readonly confirmcheckOutBtn: Locator;
    readonly finalCheckOutBtn: Locator;


    constructor(page: Page) {
        super(page);
        this.productNewArrival = page.locator('.product-image-container').first();
        this.addToCard = page.getByText('Add to Cart');
        this.confirmcheckOutBtn = page.getByText('Checkout Now');
        this.finalCheckOutBtn = page.locator('.checkout-button').first();
    }

    async purchaseNewArrival() {
        await this.waitUtils.waitForTimeoutElement(this.page);
        await this.commonUtils.clickOnElement(this.productNewArrival);
        await this.waitUtils.waitForTimeoutElement(this.page);
        await this.commonUtils.clickOnElement(this.addToCard);
        await this.waitUtils.waitForTimeoutElement(this.page);
        await this.commonUtils.clickOnElement(this.confirmcheckOutBtn);

         await this.waitUtils.waitForTimeoutElement(this.page);
        await this.waitUtils.waitForTimeoutElement(this.page);
        await this.waitUtils.waitForLoadStateForURL(this.page);

        await this.commonUtils.clickOnElement(this.finalCheckOutBtn);
        await this.waitUtils.waitForTimeoutElement(this.page);
        await this.waitUtils.waitForLoadStateForURL(this.page);
    }

}