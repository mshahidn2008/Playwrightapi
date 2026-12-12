import { test, expect } from "@playwright/test";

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