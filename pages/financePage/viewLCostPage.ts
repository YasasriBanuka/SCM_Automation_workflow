
import { Locator, Page } from "@playwright/test";

export class viewLCost {

    readonly page: Page;
    readonly btnUpadateActule: Locator;
    readonly txtAmount: Locator;
    readonly txtInvoiceNumber: Locator;
    readonly txtInvoiceDate: Locator;
    readonly fileInvoice: Locator;
    readonly btnUpdate: Locator;
    readonly btnSubmitForApproval: Locator;
    readonly txtComment: Locator;
    readonly btnSubmit: Locator;
    readonly btnApprove: Locator;
    readonly txtComments: Locator;
    readonly btnConfirmApprove: Locator;


    constructor(page: Page) {
        this.page = page;
        this.btnUpadateActule = page.getByRole('button', { name: 'Update Actual', exact: true });
        this.txtAmount = this.page.getByPlaceholder('2800');
        this.txtInvoiceNumber = this.page.getByPlaceholder('INV-2026-0041');
        this.txtInvoiceDate = this.page.locator('input[type="date"]');
        this.fileInvoice = this.page.locator('input[type="file"]');
        this.btnUpdate = this.page.getByRole('button', { name: 'Update', exact: true });
        this.btnSubmitForApproval = this.page.getByRole('button', { name: 'Submit for Approval', exact: true });
        this.txtComment = this.page.getByPlaceholder('Comment (optional)…');
        this.btnSubmit = this.page.getByRole('button', { name: 'Submit', exact: true });
        this.btnApprove = this.page.getByRole('button', { name: 'Approve', exact: true }).first();
        this.txtComments = this.page.getByPlaceholder('Comment (optional)…');
        this.btnConfirmApprove = this.page.getByRole('button', { name: 'Approve', exact: true }).last();

    }
    async updateActual() {
        await this.btnUpadateActule.click();
        await this.txtAmount.fill('2800');
        await this.txtInvoiceNumber.fill('INV-2026-0041');
        await this.txtInvoiceDate.fill('2026-11-21');
        await this.fileInvoice.setInputFiles('uploads\\creditAgreemnet.png');
        await this.btnUpdate.click();
    }
    async changeStatus() {
        await this.btnSubmitForApproval.click();
        await this.txtComment.fill('Please review and approve.');
        await this.btnSubmit.click();
    }
    async approveRequest() {
        await this.btnApprove.click();
        await this.txtComment.fill('Approved.');
        await this.btnConfirmApprove.click();
    }
}  