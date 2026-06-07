import { Page } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { loginLocators } from '../../locators/auth/login.locators';

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async gotoLogin(): Promise<this> {
    await this.goto('/todomvc');
    await this.waitForPageLoad();
    return this;
  }

  async addTodoItem(text: string): Promise<this> {
    await loginLocators.newTodo(this.page).fill(text);
    await loginLocators.newTodo(this.page).press('Enter');
    return this;
  }

  async expectTodoVisible(text: string): Promise<void> {
    await loginLocators.todoItemByText(this.page, text).waitFor({ state: 'visible' });
  }

  async getTodoCount(): Promise<number> {
    return loginLocators.todoItems(this.page).count();
  }
}
