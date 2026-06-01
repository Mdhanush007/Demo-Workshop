import{test,expect} from '@playwright/test'
let contextt;
let pagee;
test.beforeAll(async({browser})=>{
   contextt  = await browser.newContext();
   pagee =await contextt.newPage();

});
test.afterAll(async({browser})=>{
    await pagee.close();
    await contextt.close();
});

test("Launch URL and validate the page title",async({page})=>{
    
    await pagee.goto("https://demowebshop.tricentis.com/");
    await expect(pagee).toHaveTitle("Demo Web Shop");


})


