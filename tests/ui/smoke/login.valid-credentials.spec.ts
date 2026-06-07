import { test, expect } from '../../../lib/fixtures';
import { LoginPage } from '../../../pages/auth/LoginPage';
import { buildTodoItem } from '../../../test-data/factories/data.factory';

test.describe('TodoMVC Smoke @smoke', () => {
  test('should add a new todo item @smoke', async ({ page, testData }) => {
    const fixture = testData<{ todoItem: { text: string } }>('sample-data');
    const todo = buildTodoItem({ text: fixture.todoItem.text });

    const loginPage = new LoginPage(page);
    await loginPage.gotoLogin();
    await loginPage.addTodoItem(todo.text);
    await loginPage.expectTodoVisible(todo.text);

    const count = await loginPage.getTodoCount();
    expect(count).toBeGreaterThanOrEqual(1);
  });
});
