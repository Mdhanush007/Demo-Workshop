import{Page} from '@playwright/test'

export async function login(page){
    const loginn= page.getByRole('link',{name:'Log in'});
    const email=page.locator('#Email');
    const password=page.locator('#Password');
    const loginButton=page.locator('.login-button');
    await page.goto('https://demowebshop.tricentis.com/');

    await loginn.click();
   await email.fill("mahendradhaushkumar@gmail.com");
   await password.fill("Dhanush@8790");
   await loginButton.click();

} 