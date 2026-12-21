import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";


export class SelfRegisterPage extends BasePage {

    readonly firstNameTextBox: Locator;
    readonly lastNameTextBox: Locator;
    readonly emailAddressTextBox: Locator;
    readonly createPasswordTextBox: Locator;
    readonly confirmPasswordTextBox: Locator;
    readonly registerBtn: Locator;

    constructor(page: Page) {
        super(page);
        this.firstNameTextBox = page.locator("//input[@data-id='firstName']");
        this.lastNameTextBox = page.locator("//input[@data-id='lastName']");
        this.emailAddressTextBox = page.locator("//input[@data-id='email']");
        this.createPasswordTextBox = page.locator("//input[@data-id='password']");
        this.confirmPasswordTextBox = page.locator("//input[@data-id='confirmPassword']");
        this.registerBtn = page.getByText("Register");
    }


    async createAccount(password: string) {
        await this.waitUtils.waitForTimeoutElement(this.page);
        await this.commonUtils.fillInput(this.firstNameTextBox, this.randomUtils.generateRandomString(10));
        await this.waitUtils.waitForTimeoutElement(this.page);
        await this.commonUtils.fillInput(this.lastNameTextBox, this.randomUtils.generateRandomString(10));
        await this.waitUtils.waitForTimeoutElement(this.page);


        //await this.commonUtils.fillInput(this.emailAddressTextBox, this.randomUtils.generateRandomEmail());
        await this.emailAddressTextBox.pressSequentially(this.randomUtils.generateRandomEmail());
        await this.waitUtils.waitForTimeoutElement(this.page);

        await this.commonUtils.fillInput(this.createPasswordTextBox, password);
        await this.waitUtils.waitForTimeoutElement(this.page);
        await this.commonUtils.fillInput(this.confirmPasswordTextBox, password);
        await this.waitUtils.waitForTimeoutElement(this.page);
        await this.commonUtils.clickOnElement(this.registerBtn);
        await this.waitUtils.waitForTimeoutElement(this.page);
    }
}