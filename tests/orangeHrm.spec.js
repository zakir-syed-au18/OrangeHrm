import { test ,expect} from "@playwright/test";
import { Login } from "./page/login.js";
import { Dashboard } from "./page/dashbord.js";
import { PIM } from "./page/Pim.js";
import { AddEmployee } from "./page/addEmployee.js";
import { SearchEmployee } from "./page/searchemp.js";
import { DeleteEmployee } from "./page/deleteEmployee.js";

test("OrangeHrm-task",async({page})=>
{
    const loginpage = new Login(page);
    await loginpage.navigatetoLoginpage();
    const board = new Dashboard(page);
    await board.confirmdashboardscreen();
    const pim = new PIM(page);
    await pim.naviagtetopim();
    await pim.Clickadd();
    const addemp = new AddEmployee(page);
    await addemp.FirstName("John");
    await addemp.SecondName("cena");
    await addemp.Clicksave();
    await addemp.Clicksave1();
    const searchemp = new SearchEmployee(page);
    await searchemp.Clickpim();
    await searchemp.ClickEntername();
    await searchemp.EnterName("John cena");
    await searchemp.SearchName();
    await page.waitForTimeout(5000);
    const deletemp = new DeleteEmployee(page);
    await deletemp.SelectEmp();
    await deletemp.ClickDeleteBtn();
    await deletemp.ClickConfirmDelete();
})