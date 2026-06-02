import {test,expect} from '@playwright/test'


test("Register user to the Demo Workshop",async({page})=>{
    
    const register=  page.getByRole("link",{name:'Register'});
    const gender=  page.locator('#gender-male');
    const firstName= page.locator('#FirstName');
    const lastName= page.locator('#LastName');
    const email= page.locator('#Email');
    const password=  page.locator('#Password');
    const confirmPassword=  page.locator('#ConfirmPassword');
    const submit= page.locator('#register-button');
    const user= page.getByRole("link",{name:'mahendradhaushkumar@gmail.com'});


    //const genderMale=await page.getByRole("radio",{name:'Male',strict:true});
    await page.goto("https://demowebshop.tricentis.com/");
    await register.click();
    await expect(page).toHaveTitle("Demo Web Shop. Register");
    await gender.click();
    await expect(gender).toBeChecked();
    
    await firstName.fill("dhanush kumar");
    await lastName.fill("mahendra kumar");
    await email.fill("mahendradhaushkumar@gmail.com");
    await password.fill("Dhanush@8790");
    await confirmPassword.fill("Dhanush@8790");
    await submit.click();

    await expect(user).toHaveText('mahendradhaushkumar@gmail.com');

});
