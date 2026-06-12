import {test,expect} from '@playwright/test'
const Products = ["laptop", "gift", "Camera"]


test.describe("test to search projects",async()=>{
    for (const item of Products) {

    test(`search for ${item}`, async ({ page }) => {
        const searchBox = page.locator('input[value="Search store"]');
        const searchButton = page.locator('.search-box-button');
        const addToCart = page.getByRole("button", { name: 'Add to cart' });

        await page.goto("https://demowebshop.tricentis.com/");
        await searchBox.fill('fiction');
        await searchButton.click();
        await addToCart.click();
    })
}
})