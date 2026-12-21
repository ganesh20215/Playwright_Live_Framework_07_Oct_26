import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";


export class LoginPage extends BasePage {

    readonly emaiIdTextBox: Locator;
    readonly passwordTextBox: Locator;
    readonly loginBtn: Locator;
    readonly invalidLoginErrorMessage : Locator;
    readonly createAnAccountLink : Locator;

    constructor(page: Page) {
        super(page);
        this.emaiIdTextBox = page.locator("//input[@data-id='inputUsername']");
        this.passwordTextBox = page.locator("//input[@data-id='inputPassword']");
        this.loginBtn = page.getByText("Login");
        this.invalidLoginErrorMessage = page.getByText('Incorrect email or password. Please try again');
        this.createAnAccountLink = page.getByText('Create an Account');
    }


    async setLogin(userName: string, password: string) {
        await this.commonUtils.fillInput(this.emaiIdTextBox, userName);
        await this.waitUtils.waitForTimeoutElement(this.page);
        await this.commonUtils.fillInput(this.passwordTextBox, password);
        await this.waitUtils.waitForTimeoutElement(this.page);
        await this.commonUtils.clickOnElement(this.loginBtn);
        await this.waitUtils.waitForTimeoutElement(this.page);
    }

    async loginErrorMessageValidation() : Promise<boolean>{
        
        return await this.commonUtils.isElementVisible(this.invalidLoginErrorMessage);
    }

    async clickOnCreateAccountLink(){
        await this.commonUtils.clickOnElement(this.createAnAccountLink);
        await this.waitUtils.waitForLoadStateForURL(this.page);
    }
}