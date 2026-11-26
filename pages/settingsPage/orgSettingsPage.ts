import { expect, Locator, Page } from "@playwright/test";

export class addOrgData {

    readonly page: Page;
    readonly inputLogo: Locator;
    readonly btnUploadLogo: Locator;
    readonly txtOrganizationName: Locator;
    readonly txtEmail: Locator;
    readonly txtAddress: Locator;
    readonly txtPhone: Locator;
    readonly btnAddNumber: Locator;
    readonly txtAdditionalNumber: Locator;
    readonly btnSaveChanges: Locator;
    readonly toastSuccess: Locator;

    constructor(page: Page) {
        this.page = page;
        this.inputLogo = this.page.locator('input[type="file"]');
        this.btnUploadLogo = this.page.getByRole('button', { name: 'Upload Logo', exact: true });
        this.txtOrganizationName = this.page.locator('input[placeholder="INNOV8 Fusion"]');
        this.txtEmail = this.page.locator('input[type="email"]');
        this.txtAddress = this.page.locator('textarea');
        this.txtPhone = this.page.getByPlaceholder('+94 11 234 5678').first();
        this.btnAddNumber = this.page.getByRole('button', { name: 'Add Number', exact: true });
        this.txtAdditionalNumber = this.page.getByPlaceholder('+94 11 234 5678').nth(1);
        this.btnSaveChanges = this.page.getByRole('button', { name: 'Save Changes', exact: true });
        this.toastSuccess = this.page.getByRole('alert');
    }

    async addOrg() {
        await this.inputLogo.setInputFiles('uploads\\ORG_LOGO.png');
        await this.txtOrganizationName.fill('MAS Unichela');
        await this.txtEmail.fill('masuni@gmail.com');
        await this.txtAddress.fill('No. 25, Colombo Road\nKandy\nSri Lanka');
        await this.txtPhone.fill('+94 77 123 4567');
        await this.btnAddNumber.click();
        await this.txtAdditionalNumber.fill('+94 71 234 5678');
        await this.btnSaveChanges.click();
        await expect(this.toastSuccess).toContainText('Organization profile updated.');
    }
}