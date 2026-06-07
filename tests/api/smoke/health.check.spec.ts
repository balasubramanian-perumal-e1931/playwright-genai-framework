import { test, expect } from '../../../lib/fixtures';

test.describe('API Health Smoke @api @smoke', () => {
  test('should return posts list with 200 status @smoke', async ({ apiClient }) => {
    const response = await apiClient.get('/posts');
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
  });

  test('should return single post by id @smoke', async ({ apiClient }) => {
    const response = await apiClient.get('/posts/1');
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toMatchObject({
      id: 1,
      userId: expect.any(Number),
      title: expect.any(String),
      body: expect.any(String),
    });
  });
});
