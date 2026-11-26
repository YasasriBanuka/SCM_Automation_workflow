
import { Locator, Page } from "@playwright/test";

export class addLandedCost {

    readonly page: Page;
    readonly btnShipment: Locator;
    readonly txtSearchShipment: Locator;
    readonly optShipment: Locator;
    readonly btnPurchaseOrder: Locator;
    readonly txtSearchPO: Locator;
    readonly optPurchaseOrder: Locator;
    readonly btnAddComponent: Locator;
    readonly drpChargeType: Locator;
    readonly optHandling: Locator;
    readonly drpCategoryType: Locator;
    readonly optCategory: Locator;
    readonly txtDes: Locator;
    readonly drpAllocationMethod: Locator;
    readonly optAMethod: Locator;
    readonly drpCurrencyType: Locator;
    readonly optCurrency: Locator;
    readonly txtAmount: Locator;
    readonly txtExchangeRate: Locator;
    readonly txtInvoiceNumber: Locator;
    readonly txtInternalNotes: Locator;
    readonly btnCreateLandedCost: Locator;

    constructor(page: Page) {

        this.page = page;
        this.btnShipment = page.getByRole('button', { name: 'Search shipments by number or customer…' });
        this.txtSearchShipment = page.getByPlaceholder('Search shipments by number or customer…');
        this.optShipment = page.getByText('SHP-2026-0004', { exact: true });
        this.btnPurchaseOrder = page.getByRole('button', { name: 'Search POs by number or supplier…' });
        this.txtSearchPO = page.getByPlaceholder('Search POs by number or supplier…');
        this.optPurchaseOrder = page.getByText('PO-2026-0019', { exact: true });
        this.btnAddComponent = page.getByRole('button', { name: 'Add Component', exact: true });
        this.drpChargeType = this.page.getByRole('button', { name: 'freight', exact: true });
        this.optHandling = page.getByText('handling', { exact: true });
        this.drpChargeType = this.page.getByRole('button', { name: 'freight', exact: true });
        this.optHandling = page.getByText('handling', { exact: true });
        this.drpCategoryType = this.page.getByRole('button', { name: 'Freight', exact: true });
        this.optCategory = page.getByText('Customs', { exact: true });
        this.txtDes = page.getByPlaceholder('Ocean freight — Colombo to Dubai');
        this.drpAllocationMethod = this.page.getByRole('button', { name: 'by weight', exact: true });
        this.optAMethod = page.getByText('by value', { exact: true });
        this.drpCurrencyType = this.page.getByRole('button', { name: 'USD', exact: true });
        this.optCurrency = page.getByText('LKR', { exact: true });
        this.txtAmount = page.getByPlaceholder('2800.00');
        this.txtExchangeRate = page.getByPlaceholder('3100.00');
        this.txtInvoiceNumber = page.getByPlaceholder('INV-2026-0041');
        this.txtInternalNotes = page.getByPlaceholder('Internal notes…');
        this.btnCreateLandedCost = page.getByRole('button', { name: 'Create Landed Cost', exact: true });
    }

    async addLCost() {

        await this.btnShipment.click();
        await this.txtSearchShipment.fill('SHP-2026-0004');
        await this.optShipment.click();
        await this.btnPurchaseOrder.click();
        await this.txtSearchPO.fill('PO-2026-0019');
        await this.optPurchaseOrder.click();
        await this.btnAddComponent.click();
        await this.drpChargeType.click();
        await this.optHandling.click();
        await this.drpCategoryType.click();
        await this.optCategory.click();
        await this.txtDes.fill('Ocean freight — Colombo to Dubai');
        await this.drpAllocationMethod.click();
        await this.optAMethod.click();
        await this.drpCurrencyType.click();
        await this.optCurrency.click();
        await this.txtAmount.fill('2800.00');
        await this.txtExchangeRate.fill('3100.00');
        await this.txtInvoiceNumber.fill('INV-2026-0041');
        await this.txtInternalNotes.fill('Landed cost automation testing');
        await this.btnCreateLandedCost.click();
    }
}
