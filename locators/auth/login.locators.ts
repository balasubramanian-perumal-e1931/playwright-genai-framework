import { Page } from '@playwright/test';

export const loginLocators = {
  newTodo: (page: Page) => page.getByPlaceholder('What needs to be done?'),
  todoItems: (page: Page) => page.locator('.todo-list li'),
  todoItemByText: (page: Page, text: string) =>
    page.locator('.todo-list li').filter({ hasText: text }),
  toggleAll: (page: Page) => page.locator('.toggle-all'),
  clearCompleted: (page: Page) => page.getByRole('button', { name: 'Clear completed' }),
};
