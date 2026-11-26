import { Locator, Page } from "@playwright/test";

export class navigationFlow {

    readonly page: Page;

    // =============================Supplier Navigation=============================
    readonly lblSupplier: Locator;
    readonly lblDirectory: Locator;
    readonly btnAddSupplier: Locator;
    readonly btnImportSupplier: Locator;
    readonly btnExportSupplier: Locator;

    // =============================Raw Matrial Navigation=============================
    readonly lblRawMaterial: Locator;
    readonly lblRawMaterials: Locator;
    readonly btnAddRawMaterial: Locator;
    readonly btnImportRawMaterial: Locator;
    readonly btnExportRawMaterial: Locator;
    readonly clickValue: Locator;
    readonly clickDeactivateValue: Locator;
    readonly clickCannotDeactivation: Locator;

    // =============================Product Navigation=============================
    readonly lblnavigateProduct: Locator;
    readonly lblAddProductLink: Locator;
    readonly btnAddProduct: Locator;
    readonly lblPriceList: Locator;
    readonly addPriceListButton: Locator;

    readonly btnExport: Locator;

    // =============================Warehouse Navigation=============================
    readonly lblnavigateWarwehouse: Locator;
    readonly lblAddWarehouseLink: Locator;
    readonly btnAddWarehouse: Locator;
    readonly btnWarehouseName: Locator;

    // =============================Inventory Navigation=============================
    readonly lblnavigateInventory: Locator;
    readonly lblStockDashboardLink: Locator;
    readonly btnNewTransaction: Locator;
    readonly linkGoodsReceipt: Locator;
    readonly cycleCountLink: Locator;

    // =============================Bill of Material=============================
    readonly lblnavigateBillOfMaterial: Locator;
    readonly lblBillOfMaterialLink: Locator;
    readonly btnAddBillOfMaterial: Locator;

    // =============================Logistics=============================

    readonly lblLogistics: Locator;
    readonly linkCarriers: Locator;
    readonly btnAddCarrier: Locator;
    readonly linkVehicle: Locator;
    readonly btnAddVehicle: Locator;
    readonly linkRoute: Locator;
    readonly btnAddRoute: Locator;

    // =============================Customer=============================
    readonly lblCustomer: Locator;
    readonly linkDirectory: Locator;
    readonly btnAddCustomer: Locator;

    // =============================Customer=============================
    readonly lblComplaints: Locator;
    readonly linkAllComplaints: Locator;
    readonly btnNewComplaint: Locator;
    readonly lblPortalLinks: Locator;

    // =============================Order Management=============================
    readonly OrderManagement: Locator;
    readonly linkOrders: Locator;
    readonly btnSalesOrder: Locator;
    readonly linkPickLists: Locator;
    readonly btngenPickList: Locator;

    readonly linkShipments: Locator;
    readonly btnAddShipment: Locator;

    // =============================POs=============================
    readonly lblPOs: Locator;
    readonly linkPOs: Locator;
    readonly btnAddPO: Locator;
    readonly cliclbtnStart: Locator;
    readonly clickbtnImport: Locator;

    // =============================MRP Runs=============================
    readonly lblMrp: Locator;
    readonly linkMrRuns: Locator;
    readonly btnNewMRPRun: Locator;


    // =============================Project Management =============================
    readonly lblPM: Locator;
    readonly linkPm: Locator;
    readonly btnPm: Locator;
    readonly linkPhase: Locator;
    readonly linkLabourRate: Locator;
    readonly btnAddRate: Locator;

    // =============================Staff Task =============================
    readonly lblSt: Locator;
    readonly btnTeams: Locator;
    readonly btnTask: Locator;

    // =============================RFQ Management =============================
    readonly btnRFQManagement: Locator;
    readonly lblRFQ: Locator;
    readonly btnCreateRFQ: Locator;

    // =============================Purchase Orders==============================
    readonly btnPO: Locator;
    readonly lblAllPo: Locator;
    readonly btncreatePOs: Locator;

    // ============================= Purchase Requisition ==============================
    readonly btnRPR: Locator;
    readonly btnRaisePR: Locator;

    // ============================= Finance ==============================
    readonly btnFinance: Locator;
    readonly linkLandedCosts: Locator;
    readonly btnCreateLandedCost: Locator;

    // ============================= User Management ================================
    readonly btnUserManagement: Locator;
    readonly btnUsersAndRoles: Locator;
    readonly btncreateAdmin: Locator;
    readonly btncreateUSer: Locator;
    readonly linkRolePermission: Locator;
    readonly linkGrantAccess: Locator;

    // ============================= Staff Management  ===============================
    readonly btnStaffManagement: Locator;
    readonly linkDepartment: Locator;
    readonly btnAddDepartment: Locator;
    readonly linkStaffProfile: Locator;

    //=============================Settings================================
    readonly btnSettings: Locator;
    readonly optOrganization: Locator;
    readonly optBranches: Locator;
    readonly optCurrency: Locator;
    readonly optMessagingProviders: Locator;

    constructor(page: Page) {
        this.page = page;

        //Supplier
        this.lblSupplier = page.getByRole('button', { name: 'Suppliers', exact: true });
        this.lblDirectory = page.getByRole('link', { name: 'Directory', exact: true });
        this.btnAddSupplier = page.getByRole('button', { name: 'Add Supplier', exact: true });
        this.btnImportSupplier = page.getByRole('button', { name: 'Import' });
        this.btnExportSupplier = page.getByRole('button', { name: 'Export' });

        // Raw Material
        this.lblRawMaterial = page.getByRole('button', { name: 'Raw Materials', exact: true });
        this.lblRawMaterials = page.getByRole('link', { name: 'Raw Materials', exact: true });
        this.btnAddRawMaterial = page.getByRole('button', { name: 'Add Raw Material', exact: true });
        this.btnImportRawMaterial = page.getByRole('button', { name: 'Import' });
        this.btnExportRawMaterial = page.getByRole('button', { name: 'Export' });
        this.clickValue = page.locator('tbody tr').filter({ hasText: 'RM_001' });
        this.clickDeactivateValue = page.locator('tbody tr').filter({ hasText: 'RM_002' });
        this.clickCannotDeactivation = page.locator('tbody tr').filter({ hasText: 'RM_001' });

        //Product 
        this.lblnavigateProduct = page.getByRole('button', { name: 'Products', exact: true });
        this.lblAddProductLink = page.getByRole('link', { name: 'Products', exact: true });
        this.btnAddProduct = page.getByRole('button', { name: 'Add Product', exact: true });
        this.lblPriceList = page.getByRole('link', { name: 'Price Lists', exact: true });
        this.addPriceListButton = page.getByRole('button', { name: 'Add Price List', exact: true });

        this.btnExport = page.getByRole('button', { name: 'Export', exact: true });

        //Warehouse
        this.lblnavigateWarwehouse = page.getByRole('button', { name: 'Warehouses', exact: true });
        this.lblAddWarehouseLink = page.getByRole('link', { name: 'Directory', exact: true });
        this.btnAddWarehouse = page.getByRole('button', { name: 'Add Warehouse', exact: true });
        this.btnWarehouseName = page.locator('tbody tr');

        //Inventory
        this.lblnavigateInventory = page.getByRole('button', { name: 'Inventory', exact: true });
        this.lblStockDashboardLink = page.getByRole('link', { name: 'Stock Dashboard', exact: true });
        this.btnNewTransaction = page.getByRole('button', { name: 'New Transaction', exact: true });
        this.linkGoodsReceipt = page.getByRole('link', { name: 'Goods Receipt', exact: true });
        this.cycleCountLink = page.getByRole('link', { name: 'Cycle Count', exact: true });

        //Bill of Material
        this.lblnavigateBillOfMaterial = page.getByRole('button', { name: 'Bill of Materials', exact: true });
        this.lblBillOfMaterialLink = page.getByRole('link', { name: 'All BOMs', exact: true });
        this.btnAddBillOfMaterial = page.getByRole('button', { name: 'New BOM', exact: true });

        //Logistics
        this.lblLogistics = page.getByRole('button', { name: 'Logistics', exact: true });
        this.linkCarriers = page.getByRole('link', { name: 'Carriers', exact: true });
        this.btnAddCarrier = page.getByRole('button', { name: 'Add Carrier', exact: true });
        this.linkVehicle = page.getByRole('link', { name: 'Vehicles', exact: true });
        this.btnAddVehicle = page.getByRole('button', { name: 'Add Vehicle', exact: true });
        this.linkRoute = page.getByRole('link', { name: 'Routes', exact: true });
        this.btnAddRoute = page.getByRole('button', { name: 'Create Route', exact: true });

        //Customer
        this.lblCustomer = page.getByRole('button', { name: 'Customer', exact: true });
        this.linkDirectory = page.getByRole('link', { name: 'Directory', exact: true });
        this.btnAddCustomer = page.getByRole('button', { name: 'Add Customer', exact: true });

        //Complaints & Issue Management
        this.lblComplaints = page.getByRole('button', { name: 'Complaints & Issue Management', exact: true });
        this.linkAllComplaints = page.getByRole('link', { name: 'All Complaints', exact: true });
        this.btnNewComplaint = page.getByRole('button', { name: 'New Complaint', exact: true });
        this.lblPortalLinks = page.getByRole('link', { name: 'Portal Links', exact: true });

        //order Management 
        this.OrderManagement = page.getByRole('button', { name: 'Order Management', exact: true });
        this.linkOrders = page.getByRole('link', { name: 'Orders', exact: true });
        this.linkPickLists = page.getByRole('link', { name: 'Pick Lists', exact: true });
        this.linkShipments = page.getByRole('link', { name: 'Shipments', exact: true });
        this.btnSalesOrder = page.getByRole('button', { name: 'New Sales Order', exact: true });
        this.btngenPickList = page.getByRole('button', { name: 'Generate Pick List', exact: true });
        this.btnAddShipment = page.getByRole('button', { name: 'Create Shipment', exact: true });

        //POs
        this.lblPOs = page.getByRole('button', { name: 'Production', exact: true });
        this.linkPOs = page.getByRole('link', { name: 'Production Orders', exact: true });
        this.btnAddPO = page.getByRole('button', { name: 'New Production Order', exact: true });
        this.cliclbtnStart = page.getByRole('button', { name: 'Start', exact: true });
        this.clickbtnImport = page.getByRole('button', { name: 'Import', exact: true });

        //MRP Runs
        this.lblMrp = page.getByRole('button', { name: 'MRP', exact: true });
        this.linkMrRuns = page.getByRole('link', { name: 'MRP Runs', exact: true });
        this.btnNewMRPRun = page.getByRole('button', { name: 'New MRP Run', exact: true });

        //PM
        this.lblPM = page.getByRole('button', { name: 'Project Management', exact: true });
        this.linkPm = page.getByRole('link', { name: 'Projects', exact: true });
        this.btnPm = page.getByRole('button', { name: 'New Project', exact: true });
        this.linkPhase = page.getByRole('button', { name: 'Phases', exact: true });
        this.linkLabourRate = page.getByRole('link', { name: 'Labour Rates', exact: true });
        this.btnAddRate = page.getByRole('button', { name: 'Add Rate', exact: true });

        //staff task 
        this.lblSt = page.getByRole('link', { name: 'Staff Tasks', exact: true });
        this.btnTeams = page.getByRole('button', { name: 'Teams', exact: true });
        this.btnTask = page.getByRole('button', { name: ' Create Task', exact: true });

        //RFQ 
        this.btnRFQManagement = page.getByRole('button', { name: 'RFQ Management', exact: true });
        this.lblRFQ = page.getByRole('link', { name: 'RFQ List', exact: true });
        this.btnCreateRFQ = page.getByRole('button', { name: 'Create RFQ', exact: true });

        //Purchase Orders
        this.btnPO = page.getByRole('button', { name: 'Purchase Orders', exact: true });
        this.lblAllPo = page.getByRole('link', { name: 'All POs', exact: true });
        this.btncreatePOs = page.getByRole('button', { name: 'Create PO', exact: true });

        //RPR
        this.btnRPR = page.getByRole('link', { name: 'Purchase Requisitions', exact: true });
        this.btnRaisePR = page.getByRole('button', { name: 'Raise PR', exact: true });

        //Finance
        this.btnFinance = page.getByRole('button', { name: 'Finance', exact: true });
        this.linkLandedCosts = page.getByRole('link', { name: 'Landed Costs', exact: true });
        this.btnCreateLandedCost = page.getByRole('button', { name: 'Create Landed Cost', exact: true });

        //User Management 
        this.btnUserManagement = this.page.getByRole('button', { name: 'User Management', exact: true });
        this.btnUsersAndRoles = this.page.getByRole('link', { name: 'Users & Roles', exact: true });
        this.btncreateAdmin = this.page.getByRole('button', { name: 'Create Admin', exact: true });
        this.btncreateUSer = this.page.getByRole('button', { name: 'Create User', exact: true });
        this.linkRolePermission = this.page.getByRole('link', { name: 'Roles & Permissions', exact: true });
        this.linkGrantAccess = this.page.getByRole('link', { name: 'Temporary Access', exact: true });

        //Staff Management 
        this.btnStaffManagement = page.getByRole('button', { name: 'Staff Management', exact: true });
        this.linkDepartment = page.getByRole('link', { name: 'Departments', exact: true });
        this.btnAddDepartment = this.page.getByRole('button', { name: 'Add Department', exact: true });
        this.linkStaffProfile = page.getByRole('link', { name: 'Staff Profiles', exact: true });

        //Settings
        this.btnSettings = this.page.getByRole('button', { name: 'Settings', exact: true });
        this.optOrganization = this.page.getByRole('link', { name: 'Organization', exact: true })
        this.optBranches = this.page.getByRole('link', { name: 'Branches', exact: true });
        this.optCurrency = this.page.getByRole('link', { name: 'Currency', exact: true });
        this.optMessagingProviders = this.page.getByRole('link', { name: 'Messaging Providers', exact: true });

    }
    //Supplier 
    async clickLblSupplier() {
        await this.lblSupplier.click();
    }
    async ClicklblDirectory() {
        await this.lblDirectory.click();
    }
    async clickbtnAddSupplier() {
        await this.btnAddSupplier.click();
    }
    async clickImportSupplier() {
        await this.btnImportSupplier.click();
    }
    async clickExportSupplier() {
        await this.btnExportSupplier.click();
    }

    //Raw Materila
    async clickLblRawMaterial() {
        await this.lblRawMaterial.click();
    }
    async ClicklblRawMaterials() {
        await this.lblRawMaterials.click();
    }
    async clickbbtnAddRawMaterial() {
        await this.btnAddRawMaterial.click();
    }
    async clickImport() {
        await this.btnImportRawMaterial.click();
    }
    async clickExport() {
        await this.btnExportRawMaterial.click();
    }
    async clickRMRow() {
        await this.clickValue.click();
    }
    async clickDeactivatevalue() {
        await this.clickDeactivateValue.click();
    }
    async clickCannotDeactivationvalue() {
        await this.clickCannotDeactivation.click();
    }

    //product
    async clickProducts() {
        await this.lblnavigateProduct.click();
        await this.lblAddProductLink.click();
        await this.btnAddProduct.click();
    }

    async clickPriceList() {
        await this.lblnavigateProduct.click();
        await this.lblPriceList.click();
        await this.addPriceListButton.click();
    }

    async btnclickPriceList() {
        await this.lblnavigateProduct.click();
        await this.lblPriceList.click();
    }

    async clicExportkPriceList() {
        await this.btnExport.click();
    }
    // Warehouse 
    async navigateToAddWarehouse() {
        await this.lblnavigateWarwehouse.click();
        await this.lblAddWarehouseLink.click();
        await this.btnAddWarehouse.click();
    }

    async viewAddWarehouse() {
        await this.lblnavigateWarwehouse.click();
        await this.lblAddWarehouseLink.click();
    }

    async selectWarehouse(warehouseName: string) {
        await this.btnWarehouseName.filter({ hasText: warehouseName }).click();
    }

    async selectSecondWarehouse() {
        await this.btnWarehouseName.nth(1).click();
    }

    async clickInventory() {
        await this.lblnavigateInventory.click();
        await this.lblStockDashboardLink.click();
        await this.btnNewTransaction.click();
    }

    async clickInventory1() {
        await this.lblnavigateInventory.click();
        await this.lblStockDashboardLink.click();
    }
    async clickGoodsReceipt() {
        await this.lblnavigateInventory.click();
        await this.linkGoodsReceipt.click();
    }
    async clickCycleCount() {
        await this.lblnavigateInventory.click();
        await this.cycleCountLink.click();
    }

    //Bill of Material
    async clickBillOfMaterial() {
        await this.lblnavigateBillOfMaterial.click();
        await this.lblBillOfMaterialLink.click();
    }

    async clickAddBillOfMaterial() {
        await this.clickBillOfMaterial();
        await this.btnAddBillOfMaterial.click();

    }

    //Logistics
    async clickLogistics() {
        await this.lblLogistics.click();
    }

    async clickCarriers() {
        await this.clickLogistics();
        await this.linkCarriers.click();
        await this.btnAddCarrier.click();
    }
    async viewCarriers() {
        await this.clickLogistics();
        await this.linkCarriers.click();
    }

    async clickVehicle() {
        await this.clickLogistics();
        await this.linkVehicle.click();
        await this.btnAddVehicle.click();
    }

    async clickSelectedVehicle(registrationNumber: string) {
        await this.clickLogistics();
        await this.linkVehicle.click();
        const targetRow = this.page
            .locator('tbody tr')
            .filter({
                has: this.page.getByText(registrationNumber, { exact: true })
            });

        await targetRow.click();
    }

    async clickRoute() {
        await this.clickLogistics();
        await this.linkRoute.click();
        await this.btnAddRoute.click();
    }

    async viewRoute() {
        await this.clickLogistics();
        await this.linkRoute.click();
    }

    // Customer
    async clickCustomer() {
        await this.lblCustomer.click();
        await this.linkDirectory.click();
    }

    async AddCustomer() {
        await this.clickCustomer();
        await this.btnAddCustomer.click();
    }

    //Complaints
    async addNewComplaints() {
        await this.lblComplaints.click();
        await this.linkAllComplaints.click();
    }

    async NewComplaints() {
        await this.addNewComplaints();
        await this.btnNewComplaint.click();

    }

    async clickSelectedComplaint(referancenNumber: string) {
        await this.addNewComplaints()
        const targetRow = this.page
            .locator('tbody tr')
            .filter({
                has: this.page.getByText(referancenNumber, { exact: true })
            });

        await targetRow.click();
    }
    async clickPortalLinks() {
        await this.lblComplaints.click();
        await this.lblPortalLinks.click();
    }
    // order Management
    async navigationOrderManagementAction() {
        await this.OrderManagement.click();
    }
    async orderManagementAction() {
        await this.navigationOrderManagementAction();
        await this.linkOrders.click();
        await this.btnSalesOrder.click();
    }
    async viewOrder(orderNumber: string) {
        await this.navigationOrderManagementAction();
        await this.linkOrders.click();
        const targetRow = this.page
            .locator('tbody tr')
            .filter({
                has: this.page.getByText(orderNumber, { exact: true })
            });

        await targetRow.click();

    }
    async clickPickAction() {
        await this.navigationOrderManagementAction();
        await this.linkPickLists.click();
        await this.btngenPickList.click();
    }

    async viewPickAction(pickNumber: string) {
        await this.navigationOrderManagementAction();
        await this.linkPickLists.click();
        const targetRow = this.page
            .locator('tbody tr')
            .filter({
                has: this.page.getByText(pickNumber, { exact: true })
            });

        await targetRow.click();
    }

    async clickShipmentAction() {
        await this.navigationOrderManagementAction();
        await this.linkShipments.click();
        await this.btnAddShipment.click();
    }

    async viewShipmentAction(shipmentNumber: string) {
        await this.navigationOrderManagementAction();
        await this.linkShipments.click();
        const targetRow = this.page
            .locator('tbody tr')
            .filter({
                has: this.page.getByText(shipmentNumber, { exact: true })
            });

        await targetRow.click();

    }
    //POs
    async clickPOAction() {
        await this.lblPOs.click();
        await this.linkPOs.click();
    }
    async addPOAction() {
        await this.clickPOAction();
        await this.btnAddPO.click();
    }

    async clickPOActions(poNumber: string) {
        await this.clickPOAction();

        const targetRow = this.page
            .locator('tbody tr')
            .filter({
                has: this.page.getByText(poNumber, { exact: true })
            });

        await targetRow.getByRole('button', {
            name: 'Start',
            exact: true
        }).click();
    }

    async clickImportPO() {
        await this.clickPOAction();
        await this.clickbtnImport.click();
    }
    async clickMrp() {
        await this.lblMrp.click();
        await this.linkMrRuns.click();
    }
    async createMrp() {
        await this.clickMrp();
        await this.btnNewMRPRun.click();
    }
    async RunMrp() {
        await this.lblMrp.click();
    }

    async clickproject() {
        await this.lblPM.click();
        await this.linkPm.click();
    }
    async createProject() {
        await this.clickproject();
        await this.btnPm.click();
    }

    async addNewphases(projectNo: string) {

        await this.clickproject();
        const targetRow = this.page
            .locator('tbody tr')
            .filter({
                has: this.page.getByText(projectNo, { exact: true })
            });
        await targetRow.click();
        await this.linkPhase.click();
    }

    async clickLabourRate() {
        await this.lblPM.click();
        await this.linkLabourRate.click();
        await this.btnAddRate.click();
    }

    async navigateStaffTask() {
        await this.lblSt.click();
        await this.btnTeams.click();
    }
    async createStaffTask() {
        await this.lblSt.click();
        await this.btnTask.click();
    }


    async viewTask(TaskNumber: string) {
        await this.lblSt.click();
        const targetRow = this.page
            .locator('tbody tr')
            .filter({
                has: this.page.getByText(TaskNumber, { exact: true })
            });

        await targetRow.click();
    }
    //RFQ 
    async createRFQ() {
        await this.btnRFQManagement.click();
        await this.lblRFQ.click();
        await this.btnCreateRFQ.click();
    }

    async viewRfq(RFQNo: string) {
        await this.btnRFQManagement.click();
        await this.lblRFQ.click();

        const targetRow = this.page
            .locator('tbody tr')
            .filter({
                has: this.page.getByText(RFQNo, { exact: true })
            });

        await targetRow.click();
    }
    //POs
    async navigateToPurchaseOrders() {
        await this.btnPO.click();
        await this.lblAllPo.click();
    }
    async navigateToCreatePurchaseOrders() {
        await this.btnPO.click();
        await this.lblAllPo.click();
        await this.btncreatePOs.click();
    }

    async viewPos(posNo: string) {
        await this.navigateToPurchaseOrders();
        const targetRow = this.page
            .locator('tbody tr')
            .filter({
                has: this.page.getByText(posNo, { exact: true })
            });

        await targetRow.click();
    }
    async addRPR() {
        await this.btnRPR.click();
        await this.btnRaisePR.click();
    }

    async viewRpr(rprNumber: string) {
        await this.btnRPR.click();
        const targetRow = this.page
            .locator('tbody tr')
            .filter({
                has: this.page.getByText(rprNumber, { exact: true })
            });

        await targetRow.click();
    }
    //Finance
    async openFinance() {
        await this.btnFinance.click();
        await this.linkLandedCosts.click();
        await this.btnCreateLandedCost.click();
    }

    async viewFinance(LCostNumber: string) {
        await this.btnFinance.click();
        await this.linkLandedCosts.click();
        const targetRow = this.page
            .locator('tbody tr')
            .filter({
                has: this.page.getByText(LCostNumber, { exact: true })
            });

        await targetRow.click();

    }
    async navigateToUserManagement() {
        await this.btnUserManagement.click();
        await this.btnUsersAndRoles.click();
    }
    async createAdmin() {
        await this.navigateToUserManagement();
        await this.btncreateAdmin.click();
    }
    async createUSer() {
        await this.navigateToUserManagement();
        await this.btncreateUSer.click();
    }

    async addRolePermission() {
        await this.btnUserManagement.click();
        await this.linkRolePermission.click();
    }
    async addTempGrantAccess() {
        await this.btnUserManagement.click();
        await this.linkGrantAccess.click();
    }

    async navigateToStaffManagement() {
        await this.btnStaffManagement.click();
    }
    async addDepartment() {
        await this.navigateToStaffManagement();
        await this.linkDepartment.click();
        await this.btnAddDepartment.click();
    }

    async addSProfile() {
        await this.navigateToStaffManagement();
        await this.linkStaffProfile.click();
    }

    async viewStaffProfile(staffNumber: string) {
        await this.addSProfile();
        const targetRow = this.page
            .locator('tbody tr')
            .filter({
                has: this.page.getByText(staffNumber, { exact: true })
            });

        await targetRow.click();
    }

    //Setting 
    async clickSettings() {
        await this.btnSettings.click();
    }
    async clickOrg() {
        await this.btnSettings.click();
        await this.optOrganization.click();
    }
    async clickBranches() {
        await this.clickSettings();
        await this.optBranches.click();
    }
    async clickCurrency() {
        await this.clickSettings();
        await this.optCurrency.click();
    }
    async clickMessagingProviders() {
        await this.clickSettings();
        await this.optMessagingProviders.click();
    }
}