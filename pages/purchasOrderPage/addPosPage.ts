
import { Locator, Page, expect } from "@playwright/test";

export class addPos {

    readonly page: Page;
    readonly drpApprovedSupplier: Locator;
    readonly txtSearchApprovedSupplier: Locator;
    readonly optMASHoldings: Locator;
    readonly drpRfq: Locator;
    readonly txtSearchRfq: Locator;
    readonly optRfq: Locator;
    readonly txtPODate: Locator;
    readonly drpCurrency: Locator;
    readonly optLKR: Locator;
    readonly drpPaymentTerms: Locator;
    readonly optNet: Locator;
    readonly drpDeliveryTerms: Locator;
    readonly optEXW: Locator;
    readonly txtDeliveryAddress: Locator;
    readonly drpItemCode: Locator;
    readonly txtSearchItemCode: Locator;
    readonly optItemCode: Locator;
    readonly txtQuantity: Locator;
    readonly txtUnitPrice: Locator;
    readonly txtDiscount: Locator;
    readonly drpTaxRate: Locator;
    readonly txtInternalNotes: Locator;
    readonly btnCreateSubmit: Locator;

    constructor(page: Page) {
        this.page = page;

        this.drpApprovedSupplier = page.getByRole('button', { name: 'Search approved suppliers…', exact: true });
        this.txtSearchApprovedSupplier = page.getByPlaceholder('Search approved suppliers…', { exact: true });
        this.optMASHoldings = page.getByText('SUP-2026-0011', { exact: true });
        this.drpRfq = page.getByRole('button', { name: 'Search RFQ reference…', exact: true });
        this.txtSearchRfq = page.getByPlaceholder('Search RFQ number or title…', { exact: true });
        this.optRfq = page.getByText('RFQ-2026-0013', { exact: true });
        this.txtPODate = page.locator('input[type="date"]');
        this.drpCurrency = page.getByRole('button', { name: 'Select currency…', exact: true });
        this.optLKR = page.getByText('LKR', { exact: true });
        this.drpPaymentTerms = page.getByRole('button', { name: 'Net 30', exact: true });
        this.optNet = page.getByRole('option', { name: 'Net 45', exact: true });
        this.drpDeliveryTerms = page.getByRole('button', { name: 'EXW – Ex Works', exact: true });
        this.optEXW = page.getByRole('option', { name: 'FOB – Free on Board', exact: true });
        this.txtDeliveryAddress = page.getByPlaceholder('Full delivery address', { exact: true });
        this.drpItemCode = page.getByRole('button', { name: 'Search item code…', exact: true });
        this.txtSearchItemCode = page.getByPlaceholder('Search item code…', { exact: true });
        this.optItemCode = page.getByText('RM0012', { exact: true });
        this.txtQuantity = page.locator('input[type="number"][min="0.001"]');
        this.txtUnitPrice = page.locator('input[type="number"][min="0"][step="0.01"]');
        this.txtDiscount = page.locator('input[type="number"][min="0"][step="0.5"]');
        this.drpTaxRate = page.locator('select').filter({has: page.locator('option[value="5"]')});
        this.txtInternalNotes = page.getByPlaceholder( 'Any internal notes or special instructions for this purchase order…', { exact: true } );
        this.btnCreateSubmit = page.getByRole('button', {name: 'Create & Submit', exact: true});
    }

    async addPos() {

        await this.drpApprovedSupplier.click();
        await this.txtSearchApprovedSupplier.fill('SUP-2026-0011');
        await this.optMASHoldings.click();
        await this.drpRfq.click();
        await this.txtSearchRfq.fill('RFQ-2026-0013');
        await this.optRfq.click();
        await this.txtPODate.fill('2026-11-25');
        await this.drpCurrency.click();
        await this.optLKR.click();

        // Verify default Payment Terms
        await this.drpPaymentTerms.click();
        await this.optNet.click();
        await this.drpDeliveryTerms.click();
        await this.optEXW.click();
        await this.txtDeliveryAddress.fill('Colombo, Sri Lanka');
        await this.drpItemCode.click();
        await this.txtSearchItemCode.fill('RM0012');
        await this.optItemCode.click();
        await this.txtQuantity.fill('100');
        await this.txtUnitPrice.fill('1000');
        await this.txtDiscount.fill('5');
        await this.drpTaxRate.selectOption('5');
        await this.txtInternalNotes.fill(
            'Please ensure the items are delivered on or before the agreed delivery date.');
        await this.btnCreateSubmit.click();
    }
}
