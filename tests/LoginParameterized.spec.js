import { test, expect } from '@playwright/test'
import fs from 'fs'


const jsonPath = 'tests/testData/TestData1.json'

const filedata = JSON.parse(fs.readFileSync(jsonPath, "utf-8"));

test.describe("parameterized Login", async()=> {
    for (const data of filedata) {
        test(`Login -TC-001 for ${data.email}`, async ({ page }) => {
            const login = page.getByRole('link', { name: 'Log in' });
            const email = page.locator('#Email');
            const password = page.locator('#Password');
            const loginButton = page.locator('.login-button');
            await page.goto("https://demowebshop.tricentis.com/");

            await login.click();
            await email.fill(data.email);
            await password.fill(data.password);
            await loginButton.click();

            await expect(page.getByText('No customer account found')).toBeVisible()

        });
    }
})




