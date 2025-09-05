// @ts-check
import { test, expect } from '@playwright/test';
const { LoginPage } = require('../pages/LoginPage');
const { HomePage } = require('../pages/HomePage');

test.describe('EMS Automation', () => {
  test('Login and Logout the EMS application with toaster message', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);

    // 1) Launch the URL
    await loginPage.goto('https://dc-ems-app-qa-a5eaczb2ajdud7em.eastus-01.azurewebsites.net/#/auth/login');

    // 2) Provide credentials and login
    await loginPage.login('admin@ems.com', 'Admin@123');

    // 3) Wait for page to load
    await page.waitForLoadState('networkidle');

  // 4) Click LOGOUT and immediately read and print toaster message
  await homePage.logout();
  const toasterMsg = await homePage.getToasterMessage();
  console.log('Successfully logged out', toasterMsg);
  });
});
