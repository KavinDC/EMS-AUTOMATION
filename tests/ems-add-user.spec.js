// @ts-check
import { test, expect } from '@playwright/test';
const { LoginPage } = require('../pages/LoginPage');
const { UserPage } = require('../pages/UserPage');

// Make sure you have an image at assets/test-user.jpg

test.describe('EMS Add User', () => {
  test('Add User flow, Edit and toaster validation', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const userPage = new UserPage(page);

    // Login
    await loginPage.goto('https://dc-ems-app-qa-a5eaczb2ajdud7em.eastus-01.azurewebsites.net/#/auth/login');
    await loginPage.login('admin@ems.com', 'Admin@123');
    await page.waitForLoadState('networkidle');

    // 1) Go to Users page
    await userPage.goToUsers();
    await page.waitForLoadState('networkidle');

    // 2) Add user with random details
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    const user = {
      firstName: `TestFirst${random}`,
      lastName: `TestLast${random}`,
      organisation: `Org${random}`,
      designation: `Desig${random}`,
      email: `test${random}@example.com`,
      phone: `900-000-0${random}`,
      altPhone: `800-000-0${random}`
    };
    await userPage.addUser(user);
    const path = require('path');
    const imagePath = path.resolve('C:\\Users\\pkavi\\Desktop\\EMSImages\\logo.png');
    await userPage.uploadImage(imagePath);
    await userPage.submit();

    // 3) Validate creation toaster message using POM
    const creationToast = await userPage.getToasterMessage();
    console.log('User creation toaster:', creationToast);
    expect(creationToast).toContain('User created successfully. An email will be sent to the registered email ID shortly.');

    // 4) Search and edit user using POM
    const userRow = await userPage.searchUser(user.firstName);
    if (userRow) {
      console.log('User found:', user.firstName);
      await userPage.editUser(userRow);
      await page.waitForSelector("//input[@id='lastName']", { timeout: 5000 });
      const updateMessage = await userPage.updateUserLastName();
      console.log('User update toaster:', updateMessage);
    } else {
      console.log('User not found:', user.firstName);
    }
  });
});
