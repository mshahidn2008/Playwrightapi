import { test, expect } from "@playwright/test";

function getApiTestCredentials(): { email: string; password: string } {
  const email = process.env.API_TEST_EMAIL;
  const password = process.env.API_TEST_PASSWORD;
  if (!email || !password) {
    throw new Error(
      "Set API_TEST_EMAIL and API_TEST_PASSWORD environment variables before running API login tests.",
    );
  }
  return { email, password };
}

test("API test", async ({ request }) => {
  const response = await request.get(
    "https://conduit-api.bondaracademy.com/api/articles/Playwright-Test-98762",
  );

  expect(response.status()).toBe(200);

  const body = await response.json();
  console.log(body);
  expect(body.article.slug).toBe("Playwright-Test-98762");
  expect(body.article.title).toBe("Playwright Test");
  expect(body.article.description.trim()).toBe("Ai Automation Testing");
});

test("API test for non-existing article", async ({ request }) => {
  const { email, password } = getApiTestCredentials();
  const response = await request.post(
    "https://conduit-api.bondaracademy.com/api/users/login",
    {
      data: { user: { email, password } },
    }
  );

  expect(response.status()).toBe(200);

  const tokenResponse = await response.json();
  expect(tokenResponse.user.token).toBeTruthy();
});