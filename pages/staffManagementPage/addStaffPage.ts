
import { Locator, Page } from "@playwright/test";

export class addStaff {

    readonly page: Page;
    readonly btnAddMember: Locator;
    readonly txtFirstName: Locator;
    readonly txtLastName: Locator;
    readonly txtEmail: Locator;
    readonly txtPhone: Locator;
    readonly txtJobTitle: Locator;
    readonly drpDepartment: Locator;
    readonly optFinance: Locator;
    readonly txtStartDate: Locator;
    readonly btnCreateMember:Locator;


    constructor(page: Page) {
        this.page = page;
        this.btnAddMember = page.getByRole('button', { name: 'Add Member', exact: true });
        this.txtFirstName = this.page.getByPlaceholder('Jane', { exact: true });
        this.txtLastName = page.getByPlaceholder('Perera',{ exact: true });
        this.txtEmail = page.getByPlaceholder('jane.perera@company.com');
        this.txtPhone = page.getByPlaceholder('+94 77 123 4567');
        this.txtJobTitle = page.getByPlaceholder('Warehouse Supervisor');
        this.drpDepartment = page.getByRole('button', { name: 'Select department', exact: true });
        this.optFinance = page.getByRole('option', {name: /Finance Management.*FA_001/});
        this.txtStartDate = page.locator('input[type="date"]');
        this.btnCreateMember = page.getByRole('button',{name:'Create Staff Member',exact:true});


    }
    async addNewStaff() {
        await  this.btnAddMember.click();
        await this.txtFirstName.fill('Sathushka');
        await this.txtLastName.fill('Jayaweera');
        await this.txtEmail.fill('sa@gmail.com');
        await this.txtPhone.fill('+94 77 123 4567');
        await this.txtJobTitle.fill('Account Manager');
        await this.drpDepartment.click();
        await this.optFinance.click();
        await this.txtStartDate.fill('2026-11-23');
        await this.btnCreateMember.click();


    }
} 
