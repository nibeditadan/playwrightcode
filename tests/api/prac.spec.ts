import { test, expect } from '@playwright/test';

test('API Get reuest testing', async ({ request }) => {
    const response = await request.get('https://fake-json-api.mock.beeceptor.com/users');
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    expect(responseBody).not.toBeNull();
    const firstUser = responseBody[0];
    const firstUserName = firstUser.name;
    expect.soft(firstUserName).toBe('Davonte Hammescle');
    console.log(responseBody);
})

test(' API Post Reuest Testing', async ({ request }) => {
    const response = await request.post('https://api.restful-api.dev/objects', {
        headers: {
            'Content-Type': 'application/json'
        },
        data: {

            "name": "Apple MacBook Pro 16",
            "data": {
                "year": 2019,
                "price": 1849.99,
                "CPU model": "Intel Core i9",
                "Hard disk size": "1 TB"
            }
        }
    });
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    console.log(responseBody);
    expect(responseBody.name).toBe('Apple MacBook Pro 16');
    expect(responseBody.data.year).toBe(2019);
    //expect(responseBody.email).toBe('john.doe@example.com');
})
test('API Outh1.0 Testing', async ({ request }) => {
    const response = await request.get('https://postman-echo.com/oauth1', {
        headers: {}