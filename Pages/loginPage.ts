import {} from "dotenv/config";

declare const process: {
  env: {
    USER_NAME?: string;
    PASSWORD?: string;
  };
};

export class LoginPage {
  page: any;
  constructor(page: any) {
    this.page = page;
  }

  async visitLoginPage() {
    await this.page.goto("/");
  }

  async login() {
    await this.page
      .locator('input[name = "username"]')
      .fill(process.env.USER_NAME);
    await this.page
      .locator('input[name = "password"]')
      .fill(process.env.PASSWORD);
    await this.page.locator('button[type = "submit"]').click();
  }
}
