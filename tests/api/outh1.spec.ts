import { test, expect, request } from '@playwright/test';
import OAuth from 'oauth-1.0a';
import crypto from 'crypto';

test('OAuth1 Postman Echo', async () => {
    const oauth = new OAuth({
        consumer: {
            key: 'RKCGzna7bv9YD57c',
            secret: 'D+EdQ-gs$-%@2Nu7',
        },
        signature_method: 'HMAC-SHA1',
        hash_function(baseString: string, key: string) {
            return crypto
                .createHmac('sha1', key)
                .update(baseString)
                .digest('base64');
        },
    });


    const url = 'https://postman-echo.com/oauth1';

    const authData = oauth.authorize(
        {
            url,
            method: 'GET',
        },
    );

    const apiContext = await request.newContext();

    const response = await apiContext.get(url, {
        headers: {
            ...oauth.toHeader(authData),
        },
    });

    console.log(await response.text());

    expect(response.status()).toBe(200);
    const responseBody = await response.json();
});