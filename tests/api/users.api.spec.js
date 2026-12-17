const { test, expect } = require('@playwright/test');
const { api } = require('../../test-data/testData');

test.describe('Users API @api', () => {
  test('GET /users returns 200 and a list of users @smoke', async ({
    request,
  }) => {
    const response = await request.get(`${api.baseUrl}/users`);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);
    expect(body[0]).toHaveProperty('id');
    expect(body[0]).toHaveProperty('email');
  });

  test('POST /posts creates a new resource @regression', async ({
    request,
  }) => {
    const payload = {
      title: 'Playwright API Portfolio Test',
      body: 'Automated API validation using Playwright request context.',
      userId: 1,
    };

    const response = await request.post(`${api.baseUrl}/posts`, {
      data: payload,
    });
    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body).toMatchObject(payload);
    expect(body).toHaveProperty('id');
  });

  test('DELETE /posts/1 returns 200 @regression', async ({ request }) => {
    const response = await request.delete(`${api.baseUrl}/posts/1`);
    expect(response.status()).toBe(200);
  });
});
