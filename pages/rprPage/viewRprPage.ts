
import { expect, Locator, Page } from "@playwright/test";

export class viewRpr {

    readonly page: Page;
    readonly txtRemark: Locator;
    readonly btnComment: Locator;
    readonly btnVerifyRoute: Locator;

    readonly btnSelectPerson: Locator;
    readonly txtSerachPeople: Locator;
    readonly optPeople: Locator;
    readonly txtActivityNote: Locator;
    readonly btnVerifyRoutes: Locator;
    readonly txtSuccessMessage: Locator;

    readonly btnCheckStockDispatch: Locator;
    readonly drpWarehouse: Locator;
    readonly optColombo01: Locator;
    readonly btnCheckDispatch: Locator;

    constructor(page: Page) {
        this.page = page;
        this.txtRemark = page.getByPlaceholder('Add a remark visible in the activity log…');
        this.btnComment = page.getByRole('button', { name: 'Comment', exact: true });
        this.btnVerifyRoute = page.getByRole('button', { name: 'Verify & Route', exact: true });

        this.btnSelectPerson = page.getByRole('button', { name: 'Select a person…' });
        this.txtSerachPeople = page.getByPlaceholder('Search people…');
        this.optPeople = page.getByText('Praveen Jayaweera', { exact: true });
        this.txtActivityNote = page.getByPlaceholder('Any note for the activity log…');
        this.btnVerifyRoutes = page.getByRole('button', { name: 'Verify & Route', exact: true }).last();
        this.txtSuccessMessage = page.getByRole('alert');

        this.btnCheckStockDispatch = page.getByRole('button', { name: 'Check Stock & Dispatch', exact: true });
        this.drpWarehouse = page.getByRole('button', { name: 'Select a warehouse…' });
        this.optColombo01 = page.getByRole('option', { name: 'Colombo_01', exact: true });
        this.btnCheckDispatch = page.getByRole('button', { name: 'Check & Dispatch', exact: true });

    }
    async verifyRpr() {
        // await this.txtRemark.fill('Purchase requisition reviewed and verified.');
        // await this.btnComment.click();
        await this.btnVerifyRoute.click();

        await this.btnSelectPerson.click();
        await this.txtSerachPeople.fill('Praveen Jayaweera');
        await this.optPeople.click();
        await this.txtActivityNote.fill('Purchase requisition reviewed and routed successfully.');
        await this.btnVerifyRoutes.click();
        await expect(this.txtSuccessMessage).toContainText('PR verified and routed.');
    }

    async clickDispatch() {
        await this.btnCheckStockDispatch.click();
        await this.drpWarehouse.click();
        await this.optColombo01.click();
        await this.btnCheckDispatch.click();
    }
}