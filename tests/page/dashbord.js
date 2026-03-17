import { test, expect } from '@playwright/test';
export class Dashboard {


    constructor(page)
    {
        this.page =page;
        this.dashbrd = page.locator("//h6[text()='Dashboard']");
    }
    async confirmdashboardscreen()
    {
        await expect(this.dashbrd).toContainText("Dashboard");
    }



}