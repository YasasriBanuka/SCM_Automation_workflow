
import { expect, Locator, Page } from "@playwright/test";

export class addTempAccess {

    readonly page: Page;
    readonly btnNewGrant: Locator;
    readonly drpUser: Locator;
    readonly drpSelectUserRole: Locator;
    readonly drpBranch: Locator;
    readonly txtStartDate: Locator;
    readonly txtEndDate: Locator;
    readonly txtReason: Locator;
    readonly btnCreatGrant:Locator;
    readonly toastSuccess: Locator;

    constructor(page: Page) {
        this.page = page;
        this.btnNewGrant = this.page.getByRole('button', { name: 'New Grant', exact: true });
        this.drpUser = this.page.locator('select').filter({ has: this.page.locator('option:has-text("Ranidu Jayaweera — banukadias5+ra@gmail.com")') });
        this.drpSelectUserRole = this.page.locator('select').filter({ has: this.page.locator('option:has-text("Standard User")') });
        this.drpBranch = this.page.locator('select').filter({ has: this.page.locator('option', { hasText: 'Matara (B05)' }) });
        this.txtStartDate = page.locator('input[type="datetime-local"]').nth(0);
        this.txtEndDate = page.locator('input[type="datetime-local"]').nth(1);
        this.txtReason = page.getByPlaceholder('e.g. Cover for annual leave', { exact: true });
        this.btnCreatGrant = this.page.getByRole('button', { name: 'Create Grant', exact: true });
        this.toastSuccess = page.getByRole('alert').filter({ hasText: 'Temporary grant created.'});
    }
    async addTempgrant() {
        await this.btnNewGrant.click();
        await this.drpUser.selectOption({ label: 'Ranidu Jayaweera — banukadias5+ra@gmail.com' });
        await this.drpSelectUserRole.selectOption({ label: 'Standard User' });
        await this.drpBranch.selectOption({ label: 'Matara (B05)' });
        await this.txtStartDate.fill('2026-11-24T09:00');
        await this.txtEndDate.fill('2026-11-24T17:00');
        await this.txtReason.fill('Annual leave coverage for team operations');
        await this.btnCreatGrant.click();
        await expect(this.toastSuccess).toContainText('Temporary grant created.');
    }
}

