
import { expect, Locator, Page } from "@playwright/test";

export class createUser {

    readonly page: Page;
    readonly txtFirstName: Locator;
    readonly txtLastName: Locator;
    readonly txtEmailAddress: Locator;
    readonly txtPassword: Locator;
    readonly drpUserRole: Locator;
    readonly drpBranch: Locator;
    readonly btnCreateUser: Locator;
    readonly txtSuccessMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.txtFirstName = this.page.getByPlaceholder('Jane',{ exact: true });
        this.txtLastName = this.page.getByPlaceholder('Smith');
        this.txtEmailAddress = this.page.getByPlaceholder('jane@example.com');
        this.txtPassword = this.page.getByPlaceholder('TempPass123!');
        this.drpUserRole = this.page.locator('select').filter({ has: this.page.locator('option[value="user"]') });
        this.drpBranch = this.page.locator('select').filter({ has: this.page.locator('option:has-text("Matara (B05)")') });
        this.btnCreateUser = this.page.getByRole('button', { name: 'Create User', exact: true }).last();
        this.txtSuccessMessage = this.page.getByRole('alert');
    }

    async sentUser() {
    await this.txtFirstName.fill('Ranidu');
    await this.txtLastName.fill('Jayaweera');
    await this.txtEmailAddress.fill('banukadias5+ra@gmail.com');
    await this.txtPassword.fill('Ranindu@1212');
    await this.drpUserRole.selectOption('user');
    await this.drpBranch.selectOption({ label: 'Matara (B05) — Your Branch' });
    await this.btnCreateUser.click();
    await expect(this.txtSuccessMessage).toContainText( /User .+ created successfully\./);
    }
} 