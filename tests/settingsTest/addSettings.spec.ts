import test from "@playwright/test";
import { navigationFlow } from "../../pages/navigationFLow/siteNavigation";
import { loginAsAdmin } from "../../utils/login";
import { addOrgData } from "../../pages/settingsPage/orgSettingsPage";
import { BranchManagement } from "../../pages/settingsPage/addBranchpage";
import { addCurrency } from "../../pages/settingsPage/currencyPage";
import { emailSettings } from "../../pages/settingsPage/emailSettingsPage";



test('TC_001 : Verify that an admin user can navigate settings section without any loading issue', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const settingPage = new navigationFlow(page);
    await settingPage.clickOrg();
  
    await page.waitForTimeout(4000);
});

test('TC_002 : Verify that an admin user can add new Organization Data ', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const settingPage = new navigationFlow(page);
    await settingPage.clickOrg();

    const orgNewData = new addOrgData(page);
    await orgNewData.addOrg();
  
    await page.waitForTimeout(4000);
});

test('TC_003 : Verify that an admin user can add new Branch Data ', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const settingPage = new navigationFlow(page);
    await settingPage.clickBranches();

    const orgNewData = new BranchManagement(page);
    await orgNewData.createBranch();
  
    await page.waitForTimeout(4000);
});

test('TC_004 : Verify that an admin user can edit added new Branch Data ', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const settingPage = new navigationFlow(page);
    await settingPage.clickBranches();

    const orgNewData = new BranchManagement(page);
    await orgNewData.editBranch();
  
    await page.waitForTimeout(4000);
});

test('TC_005 : Verify that an admin user can deactivate added new Branch Data ', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const settingPage = new navigationFlow(page);
    await settingPage.clickBranches();

    const deactivateBranch = new BranchManagement(page);
    await deactivateBranch.deactivateBranch();
  
    await page.waitForTimeout(4000);
});

test('TC_006 : Verify that an admin user can reactivate added new Branch Data ', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const settingPage = new navigationFlow(page);
    await settingPage.clickBranches();

    const reDeactivateBranch = new BranchManagement(page);
    await reDeactivateBranch.reactivateBranch();
  
    await page.waitForTimeout(4000);
});

test('TC_007 : Verify that an admin user can set active added new Branchs ', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const settingPage = new navigationFlow(page);
    await settingPage.clickBranches();

    const sActivateBranch = new BranchManagement(page);
    await sActivateBranch.setActivateBranch();
  
    await page.waitForTimeout(4000);
});

test('TC_008 : Verify that an admin user can add new currency details ', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const settingPage = new navigationFlow(page);
    await settingPage.clickCurrency();

    const updateCurrency = new addCurrency(page);
    await updateCurrency.addCurrency();
  
    await page.waitForTimeout(4000);
});

test('TC_008 : Verify that an admin user can add new Email setting details', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const settingPage = new navigationFlow(page);
    await settingPage.clickMessagingProviders();

    const addEmailSettings = new emailSettings(page);
    await addEmailSettings.saveEmailSettings();
  
    await page.waitForTimeout(4000);
});