import { test } from "../Fixtures/pageFixtures";
import { DashboardPage } from "../Pages/dashboardPage";
import { AdminPage } from "../Pages/adminPage";
import { CreateUser } from "../Helpers/createUser";

test.describe("Create User Test Suite", () => {
  //Hooks for login and logout before and after each test
  test.beforeEach(async ({ loginPage }) => {
    await test.step("Login to the application", async () => {
      await loginPage.visitLoginPage();
      await loginPage.login();
    });
  });

  test.afterEach(async ({ dashboardPage }) => {
    await test.step("Logout User", async () => {
      await dashboardPage.logoutUser();
    });
  });

  test.afterAll(async ({ page }) => {
    await test.step("Page Closed", async () => {
      await page.close();
    });
  });

  test("Create User and Delete User", async ({
    dashboardPage,
    adminPage,
  }: {
    dashboardPage: DashboardPage;
    adminPage: AdminPage;
  }) => {
    await test.step("Navigate to Admin Page", async () => {
      await dashboardPage.visitAdminPage();
    });

    await test.step("Add User", async () => {
      const createUser = new CreateUser();
      const user = createUser.getRandomUserName(5);
      await adminPage.addUser(user);
      await adminPage.deleteUser(user);
    });
  });

  // test("Adding Employee", async ({ page }) => {
  //   await page.getByRole("link", { name: "PIM" }).click();
  //   await page.getByRole("button", { name: " Add" }).click();
  //   await page.getByRole("textbox", { name: "First Name" }).click();
  //   await page.getByRole("textbox", { name: "First Name" }).fill("Aaqib");
  //   await page.getByRole("textbox", { name: "Middle Name" }).click();
  //   await page.getByRole("textbox", { name: "Middle Name" }).fill("Khan");
  //   await page.getByRole("textbox", { name: "Last Name" }).click();
  //   await page.getByRole("textbox", { name: "Last Name" }).fill("Qazi");
  //   await page.locator(".oxd-switch-input").click();
  //   await page.getByRole("textbox").nth(5).click();
  //   await page.getByRole("textbox").nth(5).fill("aaqib123");
  //   await page.locator('input[type="password"]').first().click();
  //   await page.locator('input[type="password"]').first().fill("Test@123");
  //   await page.locator('input[type="password"]').nth(1).click();
  //   await page.locator('input[type="password"]').nth(1).fill("Test@123");
  //   await page.getByRole("button", { name: "Save" }).click();
  //   await page.getByRole("textbox").nth(4).click();
  //   await page.getByRole("textbox").nth(4).fill("000780");
  //   await page.getByRole("button", { name: "Save" }).click();
  // });
});
