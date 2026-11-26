
import { expect, Locator, Page } from "@playwright/test";

export class createAdmin {

    readonly page: Page;
    readonly txtFirstName: Locator;
    readonly txtLastName: Locator;
    readonly txtEmailAddress: Locator;
    readonly txtPassword: Locator;
    readonly txtAdminSecret: Locator;
    readonly btnCreateAdministrator: Locator;
    readonly txtSuccessMessage: Locator;
    

    constructor(page: Page) {
        this.page = page;
        this.txtFirstName = this.page.getByPlaceholder('John');
        this.txtLastName = this.page.getByPlaceholder('Doe');
        this.txtEmailAddress = this.page.getByPlaceholder('admin@example.com');
        this.txtPassword = this.page.getByPlaceholder('adminpassword123');
        this.txtAdminSecret = this.page.getByPlaceholder('Enter server master admin secret');
        this.btnCreateAdministrator = this.page.getByRole('button', { name: 'Create Administrator', exact: true });
        this.txtSuccessMessage = this.page.getByRole('alert');
    }

    async sentAdmin() {
    await this.txtFirstName.fill('Ranidu Kanchna');
    await this.txtLastName.fill('Jayaweera');
    await this.txtEmailAddress.fill('banukadias5+ranindu@gmail.com');
    await this.txtPassword.fill('Ranindu@1212');
    await this.txtAdminSecret.fill('ZKNXyKulLgS4cZMLyt2sDs65iIB6uJz9yNuvqcu1BVE=');
    await this.btnCreateAdministrator.click();
    await expect(this.txtSuccessMessage).toContainText( /Administrator .+ created successfully\./);
    }
} 