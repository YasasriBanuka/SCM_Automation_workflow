
import { expect, Locator, Page } from "@playwright/test";

export class addRpr {

    readonly page: Page;
    readonly txtTitle: Locator;
    readonly drpDepartment: Locator;
    readonly optHR: Locator;
    readonly btnProject: Locator;
    readonly txtSearchPro: Locator;
    readonly optItem: Locator;
    readonly drpTask: Locator;
    readonly optTask: Locator;
    readonly txtReason: Locator;

    readonly btnLine: Locator;
    readonly txtSerachLine: Locator;
    readonly optLine: Locator;
    readonly txtQuantity: Locator;
    readonly txtNotes: Locator;
    readonly txtEmail: Locator;
    readonly btnRaiseRequisition: Locator;
    readonly txtSuccessMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.txtTitle = page.getByPlaceholder('e.g. Office supplies for Q3');
        this.drpDepartment = page.getByRole('button', { name: 'No department', exact: true });
        this.optHR = page.getByRole('option', { name: 'HR', exact: true });
        this.btnProject = page.getByRole('button', { name: 'Link a project…' });
        this.txtSearchPro = page.getByPlaceholder('Search projects...');
        this.optItem = page.getByText('PRJ-2026-0007', { exact: true });
        this.drpTask = page.getByRole('button', { name: 'No task', exact: true });
        this.optTask = page.getByText('TSK-0001 — Develop User Registration Functionality', { exact: true });
        this.txtReason = page.getByPlaceholder('Why these items are needed, any context for approvers…', { exact: true });

        this.btnLine = page.getByRole('button', { name: 'Select item…' });
        this.txtSerachLine = page.getByPlaceholder('Search items...');
        this.optLine = page.getByText('RM0012', { exact: true });
        this.txtQuantity = page.getByPlaceholder('Qty (PCS)');
        this.txtNotes = page.getByPlaceholder('Notes (optional)');
        this.txtEmail = page.getByPlaceholder('name@company.com');
        this.btnRaiseRequisition = page.getByRole('button', { name: 'Raise Requisition', exact: true });
        this.txtSuccessMessage = page.getByRole('alert');


    }
    async addRpr() {
        await this.txtTitle.fill('Office Supplies for HR Department');
        await this.drpDepartment.click();
        await this.optHR.click();
        await this.btnProject.click();
        await this.txtSearchPro.fill('PRJ-2026-0007');
        await this.optItem.click();
        await this.drpTask.click();
        await this.optTask.click();
        await this.txtReason.fill(
            'Required items for the HR Management System Development project.'
        );
        await this.btnLine.click();
        await this.txtSerachLine.fill('RM0012');
        await this.optLine.click();
        await this.txtQuantity.fill('1000');
        await this.txtNotes.fill('Required for HR department');
        await this.txtEmail.fill('banukadias5@gmail.com');
        await this.btnRaiseRequisition.click();
        await expect(this.txtSuccessMessage).toContainText(/PR-\d{4}-\d+ raised successfully\./);

        //\d{4} → Year (2026)
        //\d+ → Automatically generated ID number
    }

} 