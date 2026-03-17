import { test, expect } from '@playwright/test';
export class SearchEmployee
{
  constructor(page)
  {
     this.page = page;
     this.clickpim = page.locator("//span[text()='PIM']");
     this.entername = page.getByPlaceholder("Type for hints...").nth(0);
     this.search = page.locator("//button[text()=' Search ']");
  }

  async Clickpim()
  {
    await this.clickpim.click();
  }

  async ClickEntername()
  {
 
    await this.entername.click();
    await expect(this.entername).toBeVisible();
  }

  async EnterName(uname)
  {
    
      await this.entername.fill(uname);
  }

  async SearchName()
  {
    await this.search.click();
  }


}