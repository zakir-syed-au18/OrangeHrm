import { test, expect } from '@playwright/test';
export class PIM
{

  constructor(page)
  {
     this.page= page;
     this.clickpim = page.locator("//span[text()='PIM']");
     this.clickadd= page.locator("//button[text()=' Add ']")
  }
  async naviagtetopim()
  {
    await this.clickpim.click();
  }

  async Clickadd()
  {
    await this.clickadd.click();
  }

}