import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";


export class HomePage extends BasePage {

    readonly acceptCookie: Locator;
    readonly closedFirstAd: Locator;
    readonly userLogo: Locator;
    readonly shopLink: Locator;
    readonly newArrival: Locator;

    constructor(page: Page) {
        super(page);
        this.acceptCookie = page.locator('#onetrust-accept-btn-handler');
        this.closedFirstAd = page.locator("button[class=' animation-finished']");
        this.userLogo = page.locator(".icon-menu").nth(1);
        this.shopLink = page.getByText('Shop').first();
        this.newArrival = page.getByText('New Arrivals');
    }

    async acceptCookies() {
        await this.commonUtils.clickOnElement(this.acceptCookie);
        await this.waitUtils.waitForTimeoutElement(this.page);
        await this.commonUtils.clickOnElement(this.closedFirstAd);
        await this.waitUtils.waitForTimeoutElement(this.page);
    }

    async clickOnUserLogo() {
        await this.commonUtils.clickOnElement(this.userLogo);
        await this.waitUtils.waitForTimeoutElement(this.page);
    }

    async navigateShopOption() {
        await this.waitUtils.waitForTimeoutElement(this.page);
        await this.actionsUtils.hoverToElement(this.shopLink);
        await this.waitUtils.waitForTimeoutElement(this.page);
        await this.commonUtils.clickOnElement(this.newArrival);
        await this.waitUtils.waitForTimeoutElement(this.page);
    }

}