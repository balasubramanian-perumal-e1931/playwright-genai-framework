import { test, expect } from '../../../lib/fixtures';
import { validateAgainstSchema } from '../../../lib/api/schemaValidator';
import { buildPost } from '../../../test-data/factories/data.factory';

test.describe('API Posts Regression @api @regression', () => {
  test('should create a new post @regression', async ({ apiClient }) => {
    const postData = buildPost({ title: 'Regression Test Post' });
    const response = await apiClient.post('/posts', postData);

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.title).toBe(postData.title);
    expect(body.id).toBeDefined();
  });

  test('should validate post response against schema @regression', async ({ apiClient }) => {
    const response = await apiClient.get('/posts/1');
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(() => validateAgainstSchema(body, 'post')).not.toThrow();
  });

  test('should update an existing post @regression', async ({ apiClient }) => {
    const updatedTitle = 'Updated Post Title';
    const response = await apiClient.put('/posts/1', { title: updatedTitle });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.title).toBe(updatedTitle);
  });
});
