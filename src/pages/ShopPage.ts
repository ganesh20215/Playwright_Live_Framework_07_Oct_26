import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";


export class ShopPage extends BasePage{
    constructor(page : Page) {
        super(page);
    }
}