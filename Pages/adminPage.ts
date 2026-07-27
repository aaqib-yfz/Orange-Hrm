import { Page, expect, Locator } from "@playwright/test";

export class AdminPage {
  page: Page;
  readonly addUserButton: Locator;
  readonly selectUserRole: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addUserButton = this.page.getByRole("button", { name: "Add" });
    this.selectUserRole = this.page.locator(".oxd-select-text--arrow").first();
  }

  async addUser(user: string) {
    const tableRows = this.page.locator(".oxd-table-row").nth(1);
    const employeeName: string = await tableRows
      .locator("div.oxd-table-cell")
      .nth(3)
      .innerText();

    await this.addUserButton.click();
    await this.selectUserRole.click();
    await this.page.getByRole("option", { name: "Admin" }).click();
    await this.page.getByPlaceholder("Type for hints...").fill(employeeName);
    await expect(this.page.getByText("Searching....")).toBeHidden();
    await this.page.getByRole("option").first().click();

    await this.page.locator(".oxd-select-text--arrow").last().click();
    await this.page.getByRole("option", { name: "Enabled" }).click();
    await this.page.getByRole("textbox").nth(2).fill(user);
    await this.page.getByRole("textbox").nth(3).fill("Test@123");
    await this.page.getByRole("textbox").nth(4).fill("Test@123");
    await this.page.getByRole("button", { name: "Save" }).click();

    const usernameTb = this.page.getByRole("textbox").nth(1);
    await expect(usernameTb).toBeVisible();
    await this.page.getByRole("textbox").nth(1).fill(`${user}`);
    await this.page.getByRole("button", { name: "Search" }).click();

    const userExists = await this.page
      .getByRole("cell", { name: user })
      .textContent();
    await expect(userExists).toBe(user);
  }

  async deleteUser(user: string) {
    await this.page.getByRole("textbox").nth(1).fill(user);
    await this.page.getByRole("button", { name: "Search" }).click();
    await this.page.locator("button:has(.bi-trash)").click();
    await this.page.locator('button:has-text("Yes, Delete")').click();
    await expect(
      this.page.getByText("Successfully Deleted", { exact: true }),
    ).toBeVisible();
  }
}
