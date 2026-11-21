
import { Locator, Page } from "@playwright/test";

export class viewwRfq {

    readonly page: Page;
    readonly btnSendToSuppliers: Locator;
  
    constructor(page: Page) {
        this.page = page;
        this.btnSendToSuppliers = page.getByRole('button', { name: 'Send to Suppliers', exact: true });
    }
    async sentRFQ() {
        await this.btnSendToSuppliers.click();
        
    }
} 