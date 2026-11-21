import test from "@playwright/test";
import { navigationFlow } from "../../pages/navigationFLow/siteNavigation";
import { loginAsAdmin } from "../../utils/login";
import { addPos } from "../../pages/purchasOrderPage/addPosPage";
import { approvePos } from "../../pages/purchasOrderPage/viewPosOrderPage";

test('TC_001 : Verify that an admin user can navigate POs section without any loading issue', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const posPage = new navigationFlow(page);
    await posPage.navigateToPurchaseOrders();

    await page.waitForTimeout(4000);
});

test('TC_002 : Verify that an admin user can add new POs details', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const posPage = new navigationFlow(page);
    await posPage.navigateToCreatePurchaseOrders();

    const addNewPos = new addPos(page);
    await addNewPos.addPos();

    await page.waitForTimeout(4000);
});

test('TC_003 : Verify that an admin user can approved added POs details after viewing', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const posPage = new navigationFlow(page);
    await posPage.viewPos("PO-2026-0019");

    const approvepos = new approvePos(page);
    await approvepos.clickApprove();

    await page.waitForTimeout(4000);
});