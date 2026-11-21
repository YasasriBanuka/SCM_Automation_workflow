import test from "@playwright/test";
import { navigationFlow } from "../../pages/navigationFLow/siteNavigation";
import { loginAsAdmin } from "../../utils/login";
import { addNewRfq } from "../../pages/rfqPage/rfqPage";
import { viewwRfq } from "../../pages/rfqPage/viewRfqPage";

test('TC_001 : Verify that an admin user can navigate RFQ section without any loading issue', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const posPage = new navigationFlow(page);
    await posPage.createRFQ();

    await page.waitForTimeout(4000);
});


test('TC_002 : Verify that an admin user can create new RFQ ', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const posPage = new navigationFlow(page);
    await posPage.createRFQ();

    const newRfq = new addNewRfq(page);

    await newRfq.createRFQ();
    
    await page.waitForTimeout(4000);
});

test.only('TC_003: Verify that an admin user can send an RFQ to a supplier by clicking the RFQ ID.', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const posPage = new navigationFlow(page);
    await posPage.viewRfq('RFQ-2026-0013');

    const vRfq = new viewwRfq(page);
    await vRfq.sentRFQ();

    await page.waitForTimeout(4000);
});


