import {test,expect} from '@playwright/test'

test("Login -TC-001",async({page})=>{
    const login= page.getByRole('link',{name:'Log in'});
    const email=page.locator('#Email');
    const password=page.locator('#Password');
    const loginButton=page.locator('.login-button');
    await page.goto("https://demowebshop.tricentis.com/");

   await login.click();
   await email.fill("mahendradhaushkumar@gmail.com");
   await password.fill("Dhanush@8790");
   await loginButton.click();
   
   await expect(page.getByRole('link',{name:'mahendradhaushkumar@gmail.com'})).toHaveText('mahendradhaushkumar@gmail.com');





});