import test from "@playwright/test";
import { navigationFlow } from "../../pages/navigationFLow/siteNavigation";
import { loginAsAdmin } from "../../utils/login";
import { addRpr } from "../../pages/rprPage/addRprPage";
import { viewRpr } from "../../pages/rprPage/viewRprPage";


test('TC_001 : Verify that an admin user can navigate Purchase Requisition section without any loading issue', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const rprPage = new navigationFlow(page);
    await rprPage.addRPR();

    await page.waitForTimeout(4000);
});

test('TC_002 : Verify that an admin user can add new Purchase Requisition', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const rprsPage = new navigationFlow(page);
    await rprsPage.addRPR();

    const addRPR = new addRpr(page);
    await addRPR.addRpr();

    await page.waitForTimeout(4000);
});

test('TC_003 : Verify that an admin user can review and route a created Purchase Requisition', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const rprsPage = new navigationFlow(page);
    await rprsPage.viewRpr('PR-2026-0009');

    const verifyRPR = new viewRpr(page);
    await verifyRPR.verifyRpr();

    await page.waitForTimeout(4000);
});

test('TC_004 : Verify that an admin user can Check & Dispatch a created Purchase Requisition', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const rprsPage = new navigationFlow(page);
    await rprsPage.viewRpr('PR-2026-0009');

    const dispatchRPR = new viewRpr(page);
    await dispatchRPR.clickDispatch();

    await page.waitForTimeout(4000);
});



















//addRpr()