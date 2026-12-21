import { expect, Locator, Page } from "@playwright/test";


export class RandomUtils {

    constructor(page: Page) { }

    generateRandomNumber(min: number, max: number): number {
        return Math.floor(
            Math.random() * (max - min + 1)) + min;
    }

    generateRandomString(no: number): string {
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
        let result = " ";
        for (let i = 0; i < no; i++) {
            result += chars.charAt(
                Math.floor(Math.random() * chars.length)
            );
        }
        return result;
    }

    generateRandomEmail(): string {
        return `test${Date.now()}@gmail.com`
    }

}