import { test } from "@playwright/test";
import { Login } from "./page/login.js";


test( "sample login",async({page})=>
{
    const loginpage = new Login(page);
    await loginpage.navigatetoLoginpage();
    await loginpage.Loginuser();
    await loginpage.userpassword();
    await loginpage.Clickbutton();
    await loginpage.saveCredentials();
    await page.waitForTimeout(5000);
}) 