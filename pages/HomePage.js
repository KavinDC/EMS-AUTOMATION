// HomePage.js
class HomePage {
    constructor(page) {
        this.page = page;
        this.logoutButton = "//span[@class='btn logout-btn']";
        this.toasterMessage = '.toaster-success, .toast-success, .toaster'; // Adjust selector as needed
    }

    async logout() {
        await this.page.click(this.logoutButton);
    }

    async getToasterMessage() {
        // Try to get any visible text from all elements after logout
        const messages = await this.page.evaluate(() => {
            return Array.from(document.querySelectorAll('body *'))
                .filter(el => el.offsetParent !== null && el.innerText.trim().length > 0)
                .map(el => el.innerText.trim());
        });
        return messages.join('\n');
    }
}

module.exports = { HomePage };
