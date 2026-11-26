import { Locator, Page } from "@playwright/test";

export class emailSettings {

    readonly page: Page;
    readonly txtSMTPHost: Locator;
    readonly txtSMTPPort: Locator;
    readonly btnTLS: Locator;
    readonly txtUsername: Locator;
    readonly txtPassword: Locator;
    readonly txtFromEmail: Locator;
    readonly txtFromName: Locator;
    readonly btnSaveEmailSettings: Locator;
    readonly msgEmailSettingsSaved: Locator;

    constructor(page: Page) {
        this.page = page;

        this.txtSMTPHost = page.getByPlaceholder('smtp.example.com');
        this.txtSMTPPort = page.getByPlaceholder('587');
        this.btnTLS = page.getByRole('switch');
        this.txtUsername = page.getByPlaceholder('user@example.com');
        this.txtPassword = page.getByPlaceholder('Leave blank to keep the current password');
        this.txtFromEmail = page.getByPlaceholder('no-reply@example.com');
        this.txtFromName = page.getByPlaceholder('Innov8 Fusion SCM');
        this.btnSaveEmailSettings = page.getByRole('button', { name: 'Save Email Settings', exact: true });
        this.msgEmailSettingsSaved = page.getByRole('alert').filter({ hasText: 'Email settings saved.' });
    }

    async saveEmailSettings() {

        await this.txtSMTPHost.clear();
        await this.txtSMTPHost.fill('innov8fusion.com');

        await this.txtSMTPPort.clear();
        await this.txtSMTPPort.fill('465');

        await this.btnTLS.click();
        await this.btnTLS.click();

        await this.txtUsername.clear();
        await this.txtUsername.fill('no-reply@innov8fusion.com');

        await this.txtPassword.fill('xiphBY328UNQZTb');

        await this.txtFromEmail.clear();
        await this.txtFromEmail.fill('no-reply@innov8fusion.com');

        await this.txtFromName.clear();
        await this.txtFromName.fill('Innov8 Supply Chain');

        await this.btnSaveEmailSettings.click();
        await this.msgEmailSettingsSaved.waitFor({ state: 'visible' });
    }

    
}
