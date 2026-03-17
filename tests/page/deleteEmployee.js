import { expect } from "@playwright/test";
export class DeleteEmployee
{

   constructor(page)
   {
     this.page=page;
     this.selectemp=page.locator("//input[@type='checkbox']").nth(0);
     this.deletebtn=page.locator("//button[text()=' Delete Selected ']");
     this.confirmdelete = page.locator("//button[text()=' Yes, Delete ']");

   }

   async SelectEmp()
   {
      await this.selectemp.click({force:true});

   }

   async ClickDeleteBtn()
   {
     await this.deletebtn.click();
   }

   async ClickConfirmDelete()
   {
     await this.confirmdelete.click();
    await expect(this.page.getByText(" Successfully Deleted ")).toBeVisible();
   }

}