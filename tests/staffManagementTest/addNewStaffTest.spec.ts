import test from "@playwright/test";
import { navigationFlow } from "../../pages/navigationFLow/siteNavigation";
import { loginAsAdmin } from "../../utils/login";
import { addStaff } from "../../pages/staffManagementPage/addStaffPage";
import { viewStaff } from "../../pages/staffManagementPage/viewStaffPage";
import { addDepartment } from "../../pages/userManagementPage/addDepartmentPage";

test('TC_001 : Verify that an admin user can navigate staff management section without any loading issues', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const userPage = new navigationFlow(page);
    await userPage.navigateToStaffManagement();

    await page.waitForTimeout(4000);
});

test('TC_002 : Verify that an admin user can add new staff profile details', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const userPage = new navigationFlow(page);
    await userPage.addSProfile();

    const addstaffProfile = new addStaff(page);
    await addstaffProfile.addNewStaff();

    await page.waitForTimeout(4000);
});

test('TC_003: Verify that an admin user can update the details of an existing staff profile.', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const userPage = new navigationFlow(page);
    await userPage.viewStaffProfile('STF-2026-0008');

    const vStaff = new viewStaff(page);
    await vStaff.updateStaffProfile();

    await page.waitForTimeout(4000);
});

test('TC_004: Verify that an admin user can update the profile status of an existing staff profile.', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const userPage = new navigationFlow(page);
    await userPage.viewStaffProfile('STF-2026-0008');

    const vStaff = new viewStaff(page);
    await vStaff.updateStaffStatus();

    await page.waitForTimeout(4000);
});

//addDepartment
test('TC_005: Verify that an admin user can add new departmets', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const userPage = new navigationFlow(page);
    await userPage.addDepartment();

    const vStaff = new addDepartment(page);
    await vStaff.addDep();

    await page.waitForTimeout(4000);
});

