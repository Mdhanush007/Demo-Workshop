import {test as base,expect} from '@playwright/test'

export const test=base.extend({
    loggedin:async({page},use)=>{
        await page.goto('https://demowebshop.tricentis.com/');
        page.click(".ico-login");
        
        await page.fill("#Email","mahendradhaushkumar@gmail.com");
        await page.fill("#Password","Dhanush@8790");
        await page.click(".login-button");

        await use(page);

    }
});

export {expect} from '@playwright/test'