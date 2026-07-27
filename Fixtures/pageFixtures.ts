import { test as base, expect } from "@playwright/test";
import { LoginPage } from "../Pages/loginPage";
import { DashboardPage } from "../Pages/dashboardPage";
import { AdminPage } from "../Pages/adminPage";

type Fixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  adminPage: AdminPage;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
  adminPage: async ({ page }, use) => {
    await use(new AdminPage(page));
  },
});

export { expect };
