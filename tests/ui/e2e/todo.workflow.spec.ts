import { test, expect } from '../../../lib/fixtures';
import { LoginPage } from '../../../pages/auth/LoginPage';

test.describe('TodoMVC E2E Journey @e2e', () => {
  test('complete todo workflow from add to verify @e2e', async ({ page, testData }) => {
    const fixture = testData<{ todoItem: { text: string } }>('sample-data');
    const loginPage = new LoginPage(page);

    await loginPage.gotoLogin();
    await loginPage.addTodoItem(fixture.todoItem.text);
    await loginPage.expectTodoVisible(fixture.todoItem.text);

    const title = await loginPage.getTitle();
    expect(title).toContain('React');
  });
});
