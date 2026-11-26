import { expect, Locator, Page } from "@playwright/test";

export class BranchManagement {

    readonly page: Page;
    readonly btnNewBranch: Locator;
    readonly txtBranchCode: Locator;
    readonly txtBranchName: Locator;
    readonly txtApiKey: Locator;
    readonly btnCreateBranch: Locator;
    readonly toastBranchMessage: Locator;
    //edit flow 
    readonly rowBranch: Locator;
    readonly btnEditBranch: Locator;
    readonly txtEditBranchName: Locator;
    readonly btnSaveChnage: Locator;
    //deActivate flow
    readonly rowBranchs: Locator;
    readonly btnDeactivateBranch: Locator;
    readonly modalDeactivateBranch: Locator;
    readonly btnDeactivateBranchs: Locator;
    //Reactivate flow
    readonly btnReactivateBranch:Locator;
    readonly btnSetActivateBranch:Locator;

    constructor(page: Page) {
        this.page = page;
        this.btnNewBranch = this.page.getByRole('button', { name: 'New Branch', exact: true });
        this.txtBranchCode = this.page.getByPlaceholder('B01');
        this.txtBranchName = this.page.getByPlaceholder('Colombo');
        this.txtApiKey = this.page.locator('input[type="password"]');
        this.btnCreateBranch = this.page.getByRole('button', { name: 'Create Branch', exact: true });
        this.toastBranchMessage = this.page.locator('.Toastify__toast--success');
        //Edit
        this.rowBranch = this.page.locator('tr').filter({ hasText: 'CBL_003' });
        this.btnEditBranch = this.rowBranch.getByRole('button', { name: 'Edit', exact: true });
        this.txtEditBranchName = this.page.locator('input[value="Hikkaduwa BOI"]');
        this.btnSaveChnage = this.page.getByRole('button', { name: 'Save Changes', exact: true });
        //Deactivate 
        this.rowBranchs = this.page.locator('tr').filter({ hasText: 'B01' });
        this.btnDeactivateBranch = this.rowBranchs.getByRole('button', { name: 'Deactivate', exact: true });
        this.modalDeactivateBranch = this.page.getByRole('dialog');
        this.btnDeactivateBranchs = this.modalDeactivateBranch.getByRole('button', { name: 'Deactivate', exact: true });
        //Reactivate
        this.rowBranchs = this.page.locator('tr').filter({ hasText: 'B02' });
        this.btnReactivateBranch = this.rowBranchs.getByRole('button', { name: 'Reactivate', exact: true });
        //Set Active 
        this.rowBranchs = this.page.locator('tr').filter({ hasText: 'CBL_002' });
        this.btnSetActivateBranch = this.rowBranchs.getByRole('button', { name: 'Set Active', exact: true });
    }
    async createBranch() {
        await this.btnNewBranch.click();
        await this.txtBranchCode.fill('CBL_003');
        await this.txtBranchName.fill('Hikkaduwa BOI');
        await this.txtApiKey.fill('ZKNXyKulLgS4cZMLyt2sDs65iIB6uJz9yNuvqcu1BVE=');
        await this.btnCreateBranch.click();
        await expect(this.toastBranchMessage).toContainText(/Branch \w+ created/);
    }

    async editBranch() {
        await this.btnEditBranch.click();
        await this.txtEditBranchName.fill('Hikkaduwa_BOI')
        await this.btnSaveChnage.click();
        await expect(this.toastBranchMessage).toContainText(/Branch \w+ updated/);
    }

    async deactivateBranch() {
        await this.btnDeactivateBranch.click();
        await this.btnDeactivateBranchs.click();
        await expect(this.toastBranchMessage).toContainText('Branch deactivated');
    }
    async reactivateBranch() {
        await this.btnReactivateBranch.click();
        await expect(this.toastBranchMessage).toContainText(/Branch \w+ reactivated./);
    }
    async setActivateBranch() {
        await this.btnSetActivateBranch.click();
        await expect(this.toastBranchMessage).toContainText(/Active branch set to \w+\.$/);
    }
}