import { test, expect } from '../../../lib/fixtures';
import { LoginPage } from '../../../pages/auth/LoginPage';

test.describe('TodoMVC Regression @regression', () => {
  test('should display todo list after adding multiple items @regression', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.gotoLogin();

    await loginPage.addTodoItem('First task');
    await loginPage.addTodoItem('Second task');

    await loginPage.expectTodoVisible('First task');
    await loginPage.expectTodoVisible('Second task');

    const count = await loginPage.getTodoCount();
    expect(count).toBe(2);
  });

  test('should persist todo item in the list @regression', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.gotoLogin();

    const itemText = 'Persistent task';
    await loginPage.addTodoItem(itemText);
    await loginPage.expectTodoVisible(itemText);
  });
});
