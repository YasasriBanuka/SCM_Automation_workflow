import { expect, Locator, Page } from "@playwright/test";

export class addCurrency{

    readonly page: Page;
    readonly drpBranch: Locator;
    readonly drpBaseCurrency: Locator;
    readonly btnEnabledCurrency: Locator;
    readonly toastBranchMessage: Locator;
    readonly btnSaveCurrencySettings: Locator;

    constructor(page: Page) {
        this.page = page;

        this.drpBranch = page.locator('select').filter({ has: page.locator('option[value="c503584b-3a37-4ee5-b18e-33ef17ab9a77"]') });
        this.drpBaseCurrency = page.locator('select').filter({ has: page.locator('option[value="AED"]') });
        this.btnEnabledCurrency = page.getByRole('button', { name: 'LKR', exact: true });
        this.btnSaveCurrencySettings = page.getByRole('button', {name: 'Save Currency Settings',exact: true});
        this.toastBranchMessage = this.page.locator('.Toastify__toast--success');
    }

    async addCurrency() {
        await this.drpBranch.selectOption({ label: 'Galle (B02)' });
        await this.drpBaseCurrency.selectOption('LKR');
        await this.btnEnabledCurrency.click();
        await this.btnSaveCurrencySettings.click();
        await expect(this.toastBranchMessage).toContainText(/Currency settings saved for \w+\.$/);
    }
}