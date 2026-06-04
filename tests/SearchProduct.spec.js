import{test,expect} from '@playwright/test'
import {login} from '../Helper/login.js'

test("search Product & add to cart",async({page})=>{
    await login(page);
    const searchBox= page.locator('input[value="Search store"]');
    const searchButton= page.locator( '.search-box-button');
    const addToCart= page.getByRole("button",{name:'Add to cart'});

   // await page.goto("https://demowebshop.tricentis.com/");
    await searchBox.fill('fiction');
    await searchButton.click();
    await addToCart.click();

})