
import { expect, Locator, Page } from "@playwright/test";

export class addRoleAndPermission {

    readonly page: Page;
    readonly btnNewRole: Locator;
    readonly txtRole: Locator;
    readonly txtDisplayName: Locator;
    readonly txtDescription: Locator;
    readonly btnPermission: (permission: string) => Locator;
    readonly btnCreateRole: Locator;

    constructor(page: Page) {
        this.page = page;

        this.btnNewRole = page.getByRole('button', { name: ' New Role', exact: true });
        this.txtRole = page.getByPlaceholder('procurement', { exact: true });
        this.txtDisplayName = page.getByPlaceholder('Procurement Manager', { exact: true });
        this.txtDescription = page.getByPlaceholder('What this role can do', { exact: true });

        this.btnPermission = (permission: string) =>
            this.page.locator(`button[title="${permission}"]`);

        this.btnCreateRole = page.getByRole('button',{name:'Create Role',exact:true});
    }

   
    async addPermission(permissions: string[]) {
        await this.btnNewRole.click();
        await this.txtRole.fill('human_resources');
        await this.txtDisplayName.fill('HR Executive');
        await this.txtDescription.fill('Handles employee management and HR activities');
        for (const permission of permissions) {
            await this.btnPermission(permission).click();
        }
        await this.btnCreateRole.click();
    }
}
