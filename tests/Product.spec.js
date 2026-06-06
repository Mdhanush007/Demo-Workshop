//import{test,expect} from '@playwright/test'
//import {login} from '../Helper/login.js'
import {test,expect} from '../Fixtures/loggedIn.js'


test.slow("search Product & add to cart",async({loggedin})=>{
    
    const searchBox= loggedin.locator('input[value="Search store"]');
    const searchButton= loggedin.locator( '.search-box-button');
    const addToCart= loggedin.getByRole("button",{name:'Add to cart'});

    await loggedin.goto("https://demowebshop.tricentis.com/");
    await searchBox.fill('fiction');
    await searchButton.click();
    await addToCart.click();

})