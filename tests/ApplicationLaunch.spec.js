import{test,expect} from '@playwright/test'
import strict from 'node:assert/strict';


test("validate the page title",async({browser})=>{
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://demowebshop.tricentis.com/");
    await expect(page).toHaveTitle("Demo Web Shop");
});







