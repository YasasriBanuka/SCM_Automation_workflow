
import { Locator, Page } from "@playwright/test";

export class viewStaff {

    readonly page: Page;
    readonly fileUpload: Locator;
    readonly btnSaveChange: Locator;
    readonly btnUpdateStatus: Locator;
    readonly drpStatus: Locator;
    readonly optOnLeave: Locator;
    readonly txtStatusNote: Locator;
    readonly btnSave: Locator;

    constructor(page: Page) {
        this.page = page;
        this.fileUpload = page.locator('input[type="file"]');
        this.btnSaveChange = page.getByRole('button', { name: 'Save Changes', exact: true });
        this.btnUpdateStatus = this.page.getByRole('button', { name: 'Update Status', exact: true });
        this.drpStatus = this.page.getByRole('button', { name: 'Active', exact: true });
        this.optOnLeave = this.page.getByRole('option', { name: 'On Leave', exact: true });
        this.txtStatusNote = this.page.getByPlaceholder('Add a note about this status change');
        this.btnSave = this.page.getByRole('button', { name: 'Save Status', exact: true });

    }
    async updateStaffProfile() {
        await this.fileUpload.setInputFiles('uploads\\Profile_Image.jpg');
        await this.btnSaveChange.click();
    }

    async updateStaffStatus() {
        await this.btnUpdateStatus.click();
        await this.drpStatus.click();
        await this.optOnLeave.click();
        await this.txtStatusNote.fill('Staff member is currently on leave.');
        await this.btnSave.click();
    }
} 
