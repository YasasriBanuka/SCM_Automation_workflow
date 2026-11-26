import test from "@playwright/test";
import { navigationFlow } from "../../pages/navigationFLow/siteNavigation";
import { loginAsAdmin } from "../../utils/login";
import { createAdmin } from "../../pages/userManagementPage/createAdminPage";
import { createUser } from "../../pages/userManagementPage/createUserPage";
import { addNewRole } from "../../pages/userManagementPage/assignRolePage";
import { addRoleAndPermission } from "../../pages/userManagementPage/addRoleAndPermissionPage";
import { addTempAccess } from "../../pages/userManagementPage/temporaryAccessPage";

test('TC_001 : Verify that an admin user can navigate user management section without any loading issues', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const userPage = new navigationFlow(page);
    await userPage.navigateToUserManagement();

    await page.waitForTimeout(4000);
});
test('TC_002 : Verify that an admin user can add new admin details', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const userPage = new navigationFlow(page);
    await userPage.createAdmin();

    const addAdmin = new createAdmin(page);
    await addAdmin.sentAdmin();

    await page.waitForTimeout(4000);
});
test('TC_003 : Verify that an admin user can add new user details', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const userPage = new navigationFlow(page);
    await userPage.createUSer();

    const addUser = new createUser(page);
    await addUser.sentUser();

    await page.waitForTimeout(4000);
}
);
test('TC_004 : Verify that an admin user can assign a new role to a selected user.', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const userPage = new navigationFlow(page);
    await userPage.navigateToUserManagement();

    const addRole = new addNewRole(page);
    await addRole.assignNewRole();

    await page.waitForTimeout(4000);
}
);
test('TC_005 : Verify that an admin user can add new role and permission.', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const userPage = new navigationFlow(page);
    await userPage.addRolePermission();

    const addRole = new addRoleAndPermission(page);
    await addRole.addPermission([
        'audit.export',
        'bom.create',
        'branch.create',
        'customer.create',
        'inventory.view',
        'po.create',

    ]);
    await page.waitForTimeout(4000);
}
);
test('TC_006 : Verify that an admin user can add new Temporary Grant', async ({ page }) => {

    await page.goto('/signin');

    await loginAsAdmin(page);
    const userPage = new navigationFlow(page);
    await userPage.addTempGrantAccess();

    const addTemAccess = new addTempAccess(page);
    await addTemAccess.addTempgrant();
    await page.waitForTimeout(4000);
}
);