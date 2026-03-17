 export class Login  
{
  constructor(page)
  {
    this.page=page;
    this.username = page.locator("//input[@name='username']");
    this.password = page.locator("//input[@name='password']");
    this.btn = page.locator("//button[@type='submit']");
  }

  async navigatetoLoginpage()
  {
    await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  }

  async Loginuser()
  {
    await this.username.fill("Admin");
  }

  async userpassword()
  {
    await this.password.fill("admin123");
  }

  async Clickbutton()
 {
   await this.btn.click();
 }

 async saveCredentials()
 {
  await this.page.context().storageState({path:'test-data/authentication.json'})
 }                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    

 }