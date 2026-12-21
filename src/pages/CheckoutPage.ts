import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";


export class CheckoutPage extends BasePage {

    readonly contactInformation: Locator;

    constructor(page: Page) {
        super(page);
        this.contactInformation = page.getByText('Contact Information').last();;
    }

    async visibleOfContactInformation()  : Promise<boolean> {
        
        return this.commonUtils.isElementVisible(this.contactInformation);
    }

}