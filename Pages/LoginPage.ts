import {Page,Locator} from '@playwright/test';
export class LoginPage {
    page :Page;
    username_textbox:Locator;
    password_textbox:Locator;
    login_button:Locator;   

    constructor(page:Page){
        this.page = page;
        this.username_textbox = page.locator('#user-name');
        this.password_textbox = page.locator('#password');
        this.login_button = page.locator('#login-button');

    }


    async enterusername(username:string){
        await this.username_textbox.fill(username);
    }

    async enterPassword(password:string){
        await this.password_textbox.fill(password);
    }

    async clickLoginButton(){
        await this.login_button.click();
    }

    async login(username:string,password:string){
        await this.enterusername(username);
        await this.enterPassword(password);
        await this.clickLoginButton();
    }

}