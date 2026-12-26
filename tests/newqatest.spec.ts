import { test, expect } from "@playwright/test";

test.describe("My simple qa test 1", () => {

    // creating the hooks
    test.beforeEach(async ({ page }) => {
        await page.goto("https://playground.bondaracademy.com/pages/iot-dashboard");

        await page.getByText("Forms").click();
    });

    test("My simple qa test 2", async ({ page }) => {

        await page.getByText("Form Layouts").click();



    });
    test("My simple qa test 3", async ({ page }) => {


        await page.getByText("Datepicker", { exact: true }).click();
    });


});
