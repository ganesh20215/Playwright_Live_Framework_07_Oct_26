import { ActionsUtils } from "../utils/ActionsUtils";
import { WaitUtils } from "../utils/WaitUtils";
import { RandomUtils } from "../utils/RandomUtils";
import { FrameUtils } from "../utils/FrameUtils";
import { CommonUtils } from "../utils/CommonActions";
import {Page } from "@playwright/test";


export abstract class BasePage {
    
    readonly page : Page;
    readonly waitUtils : WaitUtils;
    readonly randomUtils : RandomUtils;
    readonly frameUtils : FrameUtils;
    readonly actionsUtils : ActionsUtils;
     readonly commonUtils : CommonUtils;

    constructor(page : Page){
        this.page = page;
        this.actionsUtils = new ActionsUtils(page);
        this.frameUtils = new FrameUtils(page);
        this.randomUtils = new RandomUtils(page);
        this.waitUtils = new WaitUtils(page);
        this.commonUtils = new CommonUtils(page);
    }
}