
import { expect, Locator, Page } from "@playwright/test";

export class addNewRole {

    readonly page: Page;
    readonly drpUser: Locator;
    readonly btnAssignRole: Locator;
    readonly drpSelectUserRole: Locator;
    readonly drpBranch: Locator;
    readonly btnAssign: Locator;
    readonly msgRoleAssigned: Locator;

    constructor(page: Page) {
        this.page = page;
        this.drpUser = this.page.locator('select').filter({ has: this.page.locator('option:has-text("Ranidu Jayaweera")') });
        this.btnAssignRole = this.page.getByRole('button', { name: 'Assign Role', exact: true });
        this.drpSelectUserRole = this.page.locator('select').filter({ has: this.page.locator('option:has-text("Standard User")') });
        this.drpBranch = this.page.locator('select').filter({ has: this.page.locator('option', { hasText: 'Matara (B05)' }) });
        this.btnAssign = this.page.getByRole('button', { name: 'Assign', exact: true });
        this.msgRoleAssigned = this.page.getByRole('alert');
    }
    async assignNewRole() {
        await this.drpUser.selectOption({ label: 'Ranidu Jayaweera — banukadias5+ra@gmail.com' });
        await this.btnAssignRole.click();
        await this.drpSelectUserRole.selectOption({ label: 'Standard User' });
        await this.drpBranch.selectOption({ label: 'Matara (B05)' });
        await this.btnAssign.click();
        await expect(this.msgRoleAssigned).toContainText('Role assigned.');
    }
} 
