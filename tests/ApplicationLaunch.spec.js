import{test,expect} from '@playwright/test'
import strict from 'node:assert/strict';
let contextt;
let pagee;
test.beforeAll(async({browser})=>{
   contextt  = await browser.newContext();
   pagee =await contextt.newPage();

   await pagee.goto("https://demowebshop.tricentis.com/");

});
test.afterAll(async({browser})=>{
    await pagee.close();
    await contextt.close();
});

test("validate the page title",async({page})=>{
    await expect(pagee).toHaveTitle("Demo Web Shop");
});



test.only("Register user to the Demo Workshop",async()=>{
    const register= await pagee.getByRole("link",{name:'Register'});
    const gender= await pagee.locator('#gender-male');
    const firstName=await pagee.locator('#FirstName');
    const lastName=await pagee.locator('#LastName');
    const email=await pagee.locator('#Email');
    const password= await pagee.locator('#Password');
    const confirmPassword= await pagee.locator('#ConfirmPassword');
    const submit= await pagee.locator('#register-button');
    const user=await pagee.getByRole("link",{name:'mahendradhaushkumar@gmail.com'});


    //const genderMale=await pagee.getByRole("radio",{name:'Male',strict:true});
    await register.click();
    await expect(pagee).toHaveTitle("Demo Web Shop. Register");
    await gender.click();
    await expect(gender).toBeChecked();
    
    await firstName.fill("dhanush kumar");
    await lastName.fill("mahendra kumar");
    await email.fill("mahendradhaushkumar@gmail.com");
    await password.fill("Dhanush@8790");
    await confirmPassword.fill("Dhanush@8790");
    await submit.click();

    await expect(user).toHaveText('mahendradhaushkumar@gmail.com');



    //await pagee.pause();






})