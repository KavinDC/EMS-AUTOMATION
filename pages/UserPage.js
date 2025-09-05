// ...existing code...

// UserPage.js
class UserPage {
    constructor(page) {
        this.page = page;
        this.allEventsButton = "//i[@class='fas fa-clone']";
        this.usersMenu = "//a[@href='#/user-management']";
        this.addUserButton = "//button[@id='addUser']";
        this.firstNameInput = "//input[@id='firstName']";
        this.lastNameInput = "//input[@id='lastName']";
        this.organisationInput = "//input[@id='organization']";
        this.designationInput = "//input[@id='designation']";
        this.emailInput = "//input[@id='email']";
        this.phoneInput = "//input[@id='phone']";
        this.altPhoneInput = "//input[@id='alternatePhone']";
        this.uploadButton = "//label[normalize-space()='Upload']";
        this.fileInput = "input[type='file']";
        this.submitButton = "//button[@id='submit']";
        this.toasterMessage = ".toaster-success, .toast-success, .toaster";
        this.updateButton = "//button[@id='update']";
        this.updateToastSelector = "//div[@aria-label='User updated successfully']";
    }

    async goToUsers() {
        await this.page.click(this.allEventsButton);
        await this.page.click(this.usersMenu);
        await this.page.waitForLoadState('networkidle');
    }

    async addUser(user) {
        await this.page.click(this.addUserButton);
        await this.page.fill(this.firstNameInput, user.firstName);
        await this.page.fill(this.lastNameInput, user.lastName);
        await this.page.fill(this.organisationInput, user.organisation);
        await this.page.fill(this.designationInput, user.designation);
        await this.page.fill(this.emailInput, user.email);
        await this.page.fill(this.phoneInput, user.phone);
        await this.page.fill(this.altPhoneInput, user.altPhone);
    }

    async uploadImage(imagePath) {
        await this.page.setInputFiles(this.fileInput, imagePath);
    }

    async submit() {
        await this.page.click(this.submitButton);
        await this.page.waitForTimeout(3000);
    }

    async getToasterMessage() {
        const selector = "//div[@id='toast-container']";
        await this.page.waitForSelector(selector, { timeout: 9000 });
        return await this.page.textContent(selector);
    }

    async updateUserLastName() {
        // Wait for last name input to be visible
        await this.page.waitForSelector(this.lastNameInput, { timeout: 8000, state: 'visible' });
        const lastNameInput = await this.page.$(this.lastNameInput);
        if (lastNameInput) {
            let lastNameValue = await lastNameInput.inputValue();
            const updatedLastName = lastNameValue.slice(0, -1) + String.fromCharCode(65 + Math.floor(Math.random() * 26));
            await lastNameInput.fill(updatedLastName);
            // Wait for update button to be enabled
            await this.page.waitForSelector(this.updateButton, { timeout: 8000, state: 'visible' });
            await this.page.click(this.updateButton);
            
            // Wait for toaster container to be visible and get its text
            const toasterSelector = "//div[@aria-label='User updated successfully']";
            await this.page.waitForSelector(toasterSelector, { timeout: 7000, state: 'visible' });
            const updateMessage = await this.page.textContent(toasterSelector);
            return updateMessage;
        } else {
            console.log('Last Name input not found for edit.');
            return null;
        }
    }

    async searchUser(firstName) {
        await this.page.fill('input[placeholder="Enter keyword to filter"]', firstName);
        await this.page.waitForTimeout(3000);
        return await this.page.$(`text=${firstName}`);
    }

    async editUser(userRow) {
        await userRow.hover();
        await this.page.click('button mat-icon:has-text("more_vert")');
        await this.page.click("(//button[@role='menuitem'])[1]");
    }
}

module.exports = { UserPage };
