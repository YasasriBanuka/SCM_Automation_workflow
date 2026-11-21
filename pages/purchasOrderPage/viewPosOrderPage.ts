
import { Locator, Page} from "@playwright/test";

export class approvePos {
    readonly page: Page;
    readonly btnApprove: Locator;
    readonly txtApproverName: Locator;
    readonly txtApproverDesignation: Locator;
    readonly txtApprovalComment: Locator;
    readonly btnConfirmApproval: Locator;

    constructor(page: Page) {
        this.page = page;
        this.btnApprove = page.getByRole('button', { name: 'Approve', exact: true });
        this.txtApproverName = page.getByPlaceholder('Your full name', { exact: true });
        this.txtApproverDesignation = page.getByPlaceholder('e.g. Finance Director', { exact: true });
        this.txtApprovalComment = page.getByPlaceholder('Optional comment…', { exact: true });
        this.btnConfirmApproval = page.getByRole('button', { name: 'Confirm Approval', exact: true });
    }
    async clickApprove() {
        await this.btnApprove.click();
        await this.txtApproverName.fill('Yasasri Banuka Dias Wimalaweera');
        await this.txtApproverDesignation.fill('QA Engineer');
        await this.txtApprovalComment.fill('Purchase Order reviewed and approved.');
        await this.btnConfirmApproval.click();
    }
}
