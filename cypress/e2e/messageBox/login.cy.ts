import { LoginPage } from '../../pages/LoginPage.cy';
import { AutomationPage } from '../../pages/AutomationPage.cy';
import { BotsPage } from '../../pages/BotsPage.cy';
import { MessageBoxPage } from '../../pages/MessageBoxPage.cy';

const loginPage = new LoginPage();
const automationPage = new AutomationPage();
const botsPage = new BotsPage();
const messageBoxPage = new MessageBoxPage();

describe("Use Case 1 - Full Flow", () => {

  it("Should log in, create bot, add message box, and save bot", () => {

    // ⭐ STEP 1: LOGIN
    loginPage.visit();
    loginPage.enterUsername("divyam12saini09@gmail.com");
    loginPage.enterPassword("Divyam@1408");
    loginPage.clickLogin();
    loginPage.assertLoginSuccess();

    // ⭐ STEP 2: NAVIGATION
    automationPage.openAutomationMenu();
    automationPage.assertAutomationPageLoaded();

    // ⭐ STEP 3: BOT CREATION
    const botName = "MessageBoxBot_" + Date.now();  // ⭐ UNIQUE BOT NAME
    botsPage.navigateToSampleBots();
    botsPage.clickCreateButton();
    botsPage.selectCreateBot();
    botsPage.enterBotName(botName);
    botsPage.confirmCreateBot();

    // ⭐ STEP 4: MESSAGE BOX
    messageBoxPage.waitForEditor();
    messageBoxPage.addMessageBox("This is an automated Message Box");
    messageBoxPage.saveBot();
  });

});
