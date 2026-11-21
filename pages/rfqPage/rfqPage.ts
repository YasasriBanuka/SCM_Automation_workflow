
import { expect, Locator, Page } from "@playwright/test";

export class addNewRfq {

    readonly page: Page;
    readonly txtRFQTitle: Locator;
    readonly txtRFQDate: Locator;
    readonly txtRFQDescription: Locator;
    readonly drpSupplier: Locator;
    readonly txtSearchSupplier: Locator;
    readonly optMASHoldings: Locator;
    readonly btnAddLine: Locator;
    readonly drpLineItem: Locator;
    readonly txtLineItems: Locator;
    readonly optItem: Locator;
    readonly txtQuantity: Locator;
    readonly txtTargetPrice: Locator;
    readonly txtNotes: Locator;
    readonly fileUpload: Locator
    readonly btnSaveData: Locator;
    readonly toastSuccess: Locator;


    constructor(page: Page) {
        this.page = page;
        this.txtRFQTitle = page.getByPlaceholder('e.g. Steel Rod Procurement Q2', { exact: true });
        this.txtRFQDate = page.locator('input[type="date"]');
        this.txtRFQDescription = page.getByPlaceholder('e.g. Please include freight costs.', { exact: true });
        this.drpSupplier = page.getByRole('button', { name: 'Select suppliers…', exact: true });
        this.txtSearchSupplier = page.getByPlaceholder('Search suppliers...', { exact: true });
        this.optMASHoldings = page.getByText('SUP-2026-0011', { exact: true });
        this.btnAddLine = page.getByRole('button', { name: 'Add Line Item', exact: true });

        this.drpLineItem = page.getByRole('button', { name: 'Select item…', exact: true });
        this.txtLineItems = page.getByPlaceholder('Search items...', { exact: true });
        this.optItem = page.getByText('EL_001[BLENDER]', { exact: true });

        this.txtQuantity = page.getByPlaceholder('Quantity', { exact: true });
        this.txtTargetPrice = page.getByPlaceholder('Target price', { exact: true });
        this.txtNotes = page.getByPlaceholder('Notes', { exact: true });
        this.fileUpload = page.locator('input[type="file"]');
        this.btnSaveData = page.getByRole('button', { name: 'Save RFQ as Draft', exact: true });
        this.toastSuccess = page.getByRole('alert');
    }
    async createRFQ() {
        await this.txtRFQTitle.fill('RFQ Procurement Q1');
        await this.txtRFQDate.fill('2026-11-25');
        await this.txtRFQDescription.fill('Please include freight costs.');
        await this.drpSupplier.click();
        await this.txtSearchSupplier.fill('SUP-2026-0011');
        await this.optMASHoldings.click();
        await this.btnAddLine.click();

        await this.drpLineItem.click();
        await this.txtLineItems.fill('EL_001[BLENDER]');
        await this.optItem.click();

        await this.txtQuantity.fill('100');
        await this.txtTargetPrice.fill('2500');
        await this.txtNotes.fill('Urgent delivery required');

        //Doc upload funcftion
        await this.fileUpload.setInputFiles ('uploads\\RFQ.jpg');
        await this.btnSaveData.click();
        await expect(this.toastSuccess).toContainText('created successfully');
        
    }
}