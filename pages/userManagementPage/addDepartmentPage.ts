
import { Locator, Page } from "@playwright/test";

export class addDepartment {

    readonly page: Page;
    readonly txtCode: Locator;
    readonly txtName: Locator;
    readonly btnCreateDepartment: Locator;

    constructor(page: Page) {
        this.page = page;
        this.txtCode = this.page.getByPlaceholder('HR', { exact: true });
        this.txtName = this.page.getByPlaceholder('Human Resources', { exact: true });
        this.btnCreateDepartment = this.page.getByRole('button', { name: 'Create Department', exact: true });
    }

    async addDep() {
        await this.txtCode.fill('PM_001');
        await this.txtName.fill('Project Management');
        await this.btnCreateDepartment.click();
    }
}

