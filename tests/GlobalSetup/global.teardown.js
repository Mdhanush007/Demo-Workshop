import{test as teardown} from '@playwright/test'

teardown("global setup",async()=>{
    console.log("Global setup is teared down");
})