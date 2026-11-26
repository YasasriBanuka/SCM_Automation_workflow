import test from "@playwright/test";
import { navigationFlow } from "../../pages/navigationFLow/siteNavigation";
import { loginAsAdmin } from "../../utils/login";
import { addLandedCost } from "../../pages/financePage/addLandedCostPage";
import { viewLCost } from "../../pages/financePage/viewLCostPage";

test('TC_001 : Verify that an admin user can navigate Finance section without any loading issues', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const posPage = new navigationFlow(page);
    await posPage.openFinance();

    await page.waitForTimeout(4000);
});

test('TC_002 : Verify that an admin user can add new Landed Cost details', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const posPage = new navigationFlow(page);
    await posPage.openFinance();

    const addLCost = new addLandedCost(page);
    await addLCost.addLCost();

    await page.waitForTimeout(4000);
});

test('TC_003 : Verify that an admin user can update Atcual status created Landed Cost details', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const posPage = new navigationFlow(page);
    await posPage.viewFinance('LC-2026-0004');

    const LCost = new viewLCost(page);
    await LCost.updateActual();

    await page.waitForTimeout(4000);
});

test('TC_004 : Verify that an admin user can update approval status created Landed Cost details', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const posPage = new navigationFlow(page);
    await posPage.viewFinance('LC-2026-0004');

    const LCost = new viewLCost(page);
    await LCost.changeStatus();

    await page.waitForTimeout(4000);
});

test.only('TC_005 : Verify that an Admin user can approve Landed Cost details with Pending status.', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const posPage = new navigationFlow(page);
    await posPage.viewFinance('LC-2026-0004');

    const LCost = new viewLCost(page);
    await LCost.approveRequest();

    await page.waitForTimeout(4000);
});