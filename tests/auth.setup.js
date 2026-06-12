import { test as setup, expect } from '@playwright/test'
import path from 'path'

const authFile = path.join(__dirname, '../playwright/.auth/user.json');


setup("authentication", async ({ page }) => {
    const loginn = page.getByRole('link', { name: 'Log in' });
    const email = page.locator('#Email');
    const password = page.locator('#Password');
    const loginButton = page.locator('.login-button');
    await page.goto('https://demowebshop.tricentis.com/');

    await loginn.click();
    await email.fill("mahendradhaushkumar@gmail.com");
    await password.fill("Dhanush@8790");
    await loginButton.click();

    await expect(page.getByRole('link',{name:'Log out'})).toBeVisible();


    await page.context().storageState({path:authFile});
})