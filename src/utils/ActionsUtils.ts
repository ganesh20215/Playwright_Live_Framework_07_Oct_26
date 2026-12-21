
import { expect, Locator, Page } from "@playwright/test";


export class ActionsUtils {

    constructor(page: Page) { }

    async hoverToElement(element: Locator) {
        await expect.soft(element).toBeVisible();
        await element.hover();
    }

    async doubleClickOnElement(element: Locator) {
        await expect.soft(element).toBeVisible();
        await element.dblclick();
    }

    async rightClick(element: Locator) {
        await expect.soft(element).toBeVisible();
        await element.click({
            button: 'right'
        });
    }
}