
import { expect, Locator, Page } from "@playwright/test";


export class WaitUtils {

    constructor(page: Page) { }

    async waitForElement(element: Locator) {
        await element.waitFor({
            state: 'visible'
        });
    }

    async waitForElementHidden(element: Locator) {
        await element.waitFor({
            state: 'hidden'
        });
    }

    async waitForTimeoutElement(page: Page) {
        await page.waitForTimeout(2000);
    }

    
    async waitForLoadStateForURL(page: Page) {
        await page.waitForLoadState()
    }

}