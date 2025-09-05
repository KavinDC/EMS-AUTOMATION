// LoginPage.js
class LoginPage {
    constructor(page) {
        this.page = page;
        this.emailInput = "//input[@formcontrolname='username']";
        this.passwordInput = "//input[@formcontrolname='password']";
        this.loginButton = "//button[@type='submit']";
    }

    async goto(url) {
        await this.page.goto(url);
    }

    async login(email, password) {
        await this.page.fill(this.emailInput, email);
        await this.page.fill(this.passwordInput, password);
        await this.page.click(this.loginButton);
    }
}

module.exports = { LoginPage };
