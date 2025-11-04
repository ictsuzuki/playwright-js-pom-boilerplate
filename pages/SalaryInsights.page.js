// pages/SalaryInsightsPage.js
const { PATHS } = require('../data/paths');
const { BasePage } = require('./BasePage');

class SalaryInsightsPage extends BasePage {
    constructor(page) {
        super(page);
        this.page = page;
        this.roleTextField = page.locator('input[name=role]');
        this.countryTextField = page.locator('input[name="country"]');
        this.searchButton = page.locator('button[type="submit"]');
        this.titleResult = page.locator('[data-qa="salary-table"] h2');
        this.salaryAmount = page.locator('[data-qa="salary-table"] g.recharts-cartesian-axis-ticks:nth-child(1) div[class]');
    }

    get getTitleResultElem() {
        return this.titleResult;
    }

    get getSalaryAmountElem() {
        return this.salaryAmount;
    }

    async goto() {
        await this.page.goto(`dev/${PATHS.SALARY_INSIGHTS}`);
    }

    async fillRoleTextField(role) {
        await this.roleTextField.pressSequentially(role, { delay: 300 });
    }

    async selectCorrectRoleOption(role) {
        const roleOption = this.page.locator(`[data-text="${role}"]`);
        await roleOption.click();
    }

    async selectCorrectCountryOption(country) {
        const roleOption = this.page.getByText(country);
        await roleOption.click();
    }

    async fillCountryTextFile(country) {
        await this.countryTextField.pressSequentially(country, { delay: 200 });
    }

    async clickOnSearchButton() {
        await this.searchButton.click();
    }

    // Flow
    async checkSlaryPerRoleAndCountry(role, country) {
        await this.fillRoleTextField(role);
        await this.selectCorrectRoleOption(role);
        await this.fillCountryTextFile(country);
        await this.selectCorrectCountryOption(country);
        await this.clickOnSearchButton();
        await this.waitForElementToBeVisible(this.titleResult);
    }
}

module.exports = { SalaryInsightsPage };
