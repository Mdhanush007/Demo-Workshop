import { test, expect } from '../Fixtures/loggedIn.js'

const Products = ["laptop", "gift", "Camera"]


test.describe("test to search projects",async()=>{
    for (const item of Products) {

    test(`search for ${item}`, async ({ loggedin }) => {
        const searchBox = loggedin.locator('input[value="Search store"]');
        const searchButton = loggedin.locator('.search-box-button');
        const addToCart = loggedin.getByRole("button", { name: 'Add to cart' });

        await loggedin.goto("https://demowebshop.tricentis.com/");
        await searchBox.fill('fiction');
        await searchButton.click();
        await addToCart.click();
    })
}
})






