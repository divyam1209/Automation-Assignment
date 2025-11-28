import { LoginPage } from "../../pages/LoginPage.cy";
import { AutomationPage } from "../../pages/AutomationPage.cy";
import { BotsPage } from "../../pages/BotsPage.cy";
import { FormPage } from "../../pages/FormPage.cy";
import { FormDesignerPage } from "../../pages/FormDesignerPage.cy";

const loginPage = new LoginPage();
const automationPage = new AutomationPage();
const botsPage = new BotsPage();
const formPage = new FormPage();
const formDesignerPage = new FormDesignerPage();

describe("Use Case 2 - Create form, add textbox & file upload, enter text, upload file, and save", () => {

  it("Should complete full Use Case 2 flow", () => {

    // login
    loginPage.visit();
    loginPage.enterUsername("divyam12saini09@gmail.com");
    loginPage.enterPassword("Divyam@1408");
    loginPage.clickLogin();
    loginPage.assertLoginSuccess();

    // navigate
    automationPage.openAutomationMenu();
    botsPage.navigateToSampleBots();

    // open create form
    formPage.openCreateFormMenu();

    const formName = "AutoForm_" + Date.now();
    const description = "Form created automatically by Cypress";

    formPage.fillFormNameAndDescription(formName, description);
    formPage.clickCreateAndEdit();

    // ⭐ FIXED! Enable the Save button by typing into the “Form name” field on the right panel
    formPage.enterFormDesignerTitle(formName);

    // designer steps
    formDesignerPage.addTextBoxComponent();
    formDesignerPage.addFileUploadComponent();
    formDesignerPage.enterTextInFirstTextField("Automated text");
    formDesignerPage.uploadFileFromFixtures("sample-upload.txt");

    // save
    formDesignerPage.saveForm();
    formDesignerPage.assertFormSaved();
  });
});
