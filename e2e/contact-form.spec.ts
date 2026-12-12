import { expect, test, type Page } from "@playwright/test";

const endpoint = "https://formspree.io/f/**";

async function fillForm(page: Page) {
  await page.locator("#contact-name").fill("  Test User  ");
  await page.locator("#contact-email").fill("  test@example.invalid  ");
  await page.locator("#contact-topic").selectOption("Collaboration");
  await page.locator("#contact-message").fill("  Test message  ");
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("yk:locale", "en");
    localStorage.setItem("yk:animations:user", "1");
    localStorage.setItem("yk:animations:enabled", "0");
  });
});

test("successful submission shows confirmation and resets the form", async ({
  page,
}) => {
  let payload: Record<string, string> | undefined;
  await page.route(endpoint, async (route) => {
    payload = route.request().postDataJSON() as Record<string, string>;
    await route.fulfill({ status: 200, json: { ok: true } });
  });
  await page.goto("/contacts/");
  await fillForm(page);
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(
    page.getByText("Message sent — I usually reply within a day."),
  ).toBeVisible();
  expect(payload).toEqual({
    name: "Test User",
    email: "test@example.invalid",
    topic: "Collaboration",
    message: "Test message",
    _subject: "[Portfolio] Collaboration — Test User",
    _gotcha: "",
  });
  await page.getByRole("button", { name: "Send another message" }).click();
  await expect(page.locator("#contact-name")).toHaveValue("");
  await expect(page.locator("#contact-email")).toHaveValue("");
  await expect(page.locator("#contact-message")).toHaveValue("");
});

for (const scenario of [
  {
    status: 422,
    body: { errors: [{ field: "email" }] },
    message: "That email doesn’t look right — double-check it.",
  },
  {
    status: 422,
    body: { errors: [] },
    message: "Something in the form looks off — check and try again.",
  },
  {
    status: 403,
    body: { errors: [] },
    message: "Sending is blocked right now — try email instead.",
  },
  {
    status: 500,
    body: { errors: [] },
    message: "Couldn’t send — try again in a minute.",
  },
] as const) {
  test(`server error ${scenario.status} shows ${scenario.message}`, async ({
    page,
  }) => {
    await page.route(endpoint, (route) =>
      route.fulfill({ status: scenario.status, json: scenario.body }),
    );
    await page.goto("/contacts/");
    await fillForm(page);
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByText(scenario.message)).toBeVisible();
    await expect(page.locator("#contact-name")).toHaveValue("  Test User  ");
    await expect(page.locator("#contact-message")).toHaveValue(
      "  Test message  ",
    );
    await expect(
      page.getByRole("button", { name: "Send message" }),
    ).toBeEnabled();
  });
}

test("connection failure preserves input and allows retry", async ({
  page,
}) => {
  let attempts = 0;
  await page.route(endpoint, async (route) => {
    attempts += 1;
    if (attempts === 1) await route.abort("internetdisconnected");
    else await route.fulfill({ status: 200, json: { ok: true } });
  });
  await page.goto("/contacts/");
  await fillForm(page);
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(
    page.getByText("No connection — check your internet and try again."),
  ).toBeVisible();
  await expect(page.locator("#contact-message")).toHaveValue(
    "  Test message  ",
  );
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(
    page.getByText("Message sent — I usually reply within a day."),
  ).toBeVisible();
  expect(attempts).toBe(2);
});

test("invalid required fields prevent any request", async ({ page }) => {
  let attempts = 0;
  await page.route(endpoint, async (route) => {
    attempts += 1;
    await route.abort();
  });
  await page.goto("/contacts/");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.locator("#contact-name")).toBeFocused();
  expect(attempts).toBe(0);
});
