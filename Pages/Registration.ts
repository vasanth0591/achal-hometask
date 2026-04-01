import { Locator, Page } from "@playwright/test";

export class RegistrationPage{
    readonly page:Page;
    readonly firstName:Locator;
    readonly lastName:Locator;
    readonly date_of_birth:Locator;
    readonly street:Locator;
    readonly postalCode:Locator;
    readonly City:Locator;
    readonly state:Locator;
    readonly Country:Locator;
    readonly phone:Locator;
    readonly email:Locator;
    readonly password:Locator;
    readonly regBtn:Locator;

    constructor(page:Page){
        this.page = page;
        this.firstName = page.locator("#first_name");
        this.lastName = page.locator("#last_name");
        this.date_of_birth = page.locator("#dob");
        this.street = page.locator("#street");
        this.postalCode = page.locator("#postal_code");
        this.City = page.locator("#city");
        this.state = page.locator("#state");
        this.Country = page.locator("#country");
        this.phone = page.locator("#phone");
        this.email = page.locator("#email");
        this.password = page.locator("#password");
        this.regBtn = page.locator("[data-test='register-submit']");
    }

    async setName(firstName:string,lastName:string){
       await this.firstName.fill(firstName);
       await this.lastName.fill(lastName);
    }
    async setDob(DOB:string){
       await this.date_of_birth.fill(DOB);
    }
    async setAddress(street:string,postalCode:string,City:string,state:string,Country:string){
       await this.street.fill(street);
       await this.postalCode.fill(postalCode);
       await this.City.fill(City);
       await this.state.fill(state);
       await this.Country.selectOption(Country);
    }
    async setInfo(phone:string,email:string,password:string){
        await this.phone.fill(phone);
        await this.email.fill(email);
        await this.password.fill(password);
    }

    async confirm(){
        await this.regBtn.click();
    }

}

