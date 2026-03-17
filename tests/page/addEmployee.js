export class AddEmployee
{
  
    constructor(page)
    {
        this.page = page;
        this.firstname = page.locator("//input[@name='firstName']");
        this.secondName =page.locator("//input[@name='lastName']");
        this.save = page.locator("//button[text()=' Save ']");
        this.save2= page.locator("//button[text()=' Save '][1]");
    }

    async FirstName(fname)
    {
        await this.firstname.fill(fname);
    }

     async SecondName(sname)
    {
        await this.secondName.fill(sname);
    }

    async Clicksave()
    {
        await this.save.click();
    }
   
    async Clicksave1()
    {
        await this.save.click();
    }

}