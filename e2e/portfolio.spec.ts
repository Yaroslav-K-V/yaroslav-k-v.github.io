import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const locales = {
  en: {
    lang: "en",
    select: "Select language: EN",
    menu: "Toggle menu",
    projects: "Selected Engineering Works",
    contacts: "Get in Touch",
    filter: "AI & Agents",
    switchTo: "Switch language to",
    cv: "Preview CV",
  },
  ua: {
    lang: "uk",
    select: "Вибрати мову: UA",
    menu: "Перемкнути меню",
    projects: "Вибрані інженерні роботи",
    contacts: "Зв’язатися зі мною",
    filter: "AI та агенти",
    switchTo: "Змінити мову на",
    cv: "Переглянути CV",
  },
  bg: {
    lang: "bg",
    select: "Избор на език: BG",
    menu: "Превключване на менюто",
    projects: "Избрани инженерни проекти",
    contacts: "Свържете се с мен",
    filter: "AI и агенти",
    switchTo: "Смяна на езика на",
    cv: "Преглед на CV",
  },
} as const;

const localeNames = { en: "English", ua: "Українська", bg: "Български" };
type Locale = keyof typeof locales;

async function setLocale(page: Page, locale: Locale) {
  await page.addInitScript((value) => {
    if (!localStorage.getItem("yk:locale"))
      localStorage.setItem("yk:locale", value);
    localStorage.setItem("yk:animations:user", "1");
    localStorage.setItem("yk:animations:enabled", "0");
  }, locale);
}

async function expectNoOverflow(page: Page) {
  const widths = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
  }));
  expect(widths.document).toBeLessThanOrEqual(widths.viewport + 1);
}

test("language switches update labels without navigation and persist on reload", async ({
  page,
}) => {
  await setLocale(page, "en");
  await page.goto("/");
  await page.evaluate(() => {
    (window as Window & { testMarker?: string }).testMarker = "same-document";
  });
  let current: Locale = "en";
  for (const next of ["ua", "bg", "en"] as const) {
    await page.getByRole("button", { name: locales[current].select }).click();
    await page.getByRole("option", { name: localeNames[next] }).click();
    await expect(
      page.getByRole("button", { name: locales[next].select }),
    ).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute(
      "lang",
      locales[next].lang,
    );
    expect(
      await page.evaluate(
        () => (window as Window & { testMarker?: string }).testMarker,
      ),
    ).toBe("same-document");
    await page.reload();
    await expect(
      page.getByRole("button", { name: locales[next].select }),
    ).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute(
      "lang",
      locales[next].lang,
    );
    await page.evaluate(() => {
      (window as Window & { testMarker?: string }).testMarker = "same-document";
    });
    current = next;
  }
});

test("mobile navigation and dialogs work with keyboard and restore focus", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await setLocale(page, "en");
  await page.goto("/");
  const toggle = page.getByRole("button", { name: locales.en.menu });
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(
    page.locator("#mobile-nav-menu").getByRole("button", { name: "Welcome" }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(toggle).toBeFocused();

  const language = page.getByRole("button", { name: locales.en.select });
  await language.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("listbox")).toBeVisible();
  await expect(page.getByRole("option", { name: "EN English" })).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(
    page.getByRole("option", { name: "UA Українська" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("html")).toHaveAttribute("lang", "uk");
  await expect(
    page.getByRole("button", { name: locales.ua.select }),
  ).toBeFocused();

  const project = page.getByRole("button", { name: /^meetbadi\.com/ });
  await project.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "meetbadi.com" });
  await expect(dialog).toBeVisible();
  await expect(
    dialog.getByRole("button", { name: "Закрити (Esc)" }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(project).toBeFocused();
});

test("language choices can be cancelled and navigated by keyboard", async ({
  page,
}) => {
  await setLocale(page, "en");
  await page.goto("/");
  const trigger = page.getByRole("button", { name: locales.en.select });
  await trigger.focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("option", { name: "EN English" })).toBeFocused();
  await page.keyboard.press("End");
  await expect(
    page.getByRole("option", { name: "BG Български" }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(page.getByRole("listbox")).not.toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("option", { name: "EN English" })).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("button", { name: locales.bg.select }),
  ).toBeFocused();
  await expect(page.locator("html")).toHaveAttribute("lang", "bg");
});

test("CV and command dialogs support keyboard entry and closing", async ({
  page,
  browserName,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await setLocale(page, "en");
  await page.goto("/contacts/");
  const preview = page.getByRole("button", { name: locales.en.cv });
  await preview.focus();
  await page.keyboard.press("Enter");
  const cv = page.getByRole("dialog");
  await expect(cv).toBeVisible();
  await expect(cv.getByRole("button", { name: "Close [Esc]" })).toBeFocused();
  const copy = cv.getByRole("button", { name: "Copy Link" });
  const last = cv.getByRole("link", { name: /Download PDF/ }).last();
  await last.focus();
  await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");
  await expect(copy).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(last).toBeFocused();
  await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");
  await expect(copy).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(cv).not.toBeVisible();
  await expect(preview).toBeFocused();

  const command = page.getByRole("button", { name: /Command Menu/ });
  await command.focus();
  await page.keyboard.press("Enter");
  const palette = page.getByRole("dialog", { name: "Command Menu" });
  await expect(palette).toBeVisible();
  await expect(palette.getByRole("textbox")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(palette).not.toBeVisible();
  await expect(command).toBeFocused();
});

test("project and CV dialogs scroll internally without moving the page", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 600 });
  await setLocale(page, "en");
  await page.goto("/");
  await page.getByRole("button", { name: /^meetbadi\.com/ }).click();
  const project = page.getByRole("dialog", { name: "meetbadi.com" });
  const projectScroll = project.locator(".overflow-y-auto");
  await expect(projectScroll).toBeVisible();
  const before = await page.evaluate(() => window.scrollY);
  await projectScroll.hover();
  await page.mouse.wheel(0, 500);
  await expect
    .poll(() => projectScroll.evaluate((node) => node.scrollTop))
    .toBeGreaterThan(0);
  expect(await page.evaluate(() => window.scrollY)).toBe(before);
  await page.keyboard.press("Escape");

  await page.goto("/contacts/");
  await page.getByRole("button", { name: locales.en.cv }).click();
  const cvScroll = page.getByRole("dialog").locator(".overflow-y-auto");
  await expect(cvScroll).toBeVisible();
  const beforeCv = await page.evaluate(() => window.scrollY);
  await cvScroll.hover();
  await page.mouse.wheel(0, 500);
  await expect
    .poll(() => cvScroll.evaluate((node) => node.scrollTop))
    .toBeGreaterThan(0);
  expect(await page.evaluate(() => window.scrollY)).toBe(beforeCv);
});

for (const locale of ["en", "ua", "bg"] as const) {
  test(`axe checks pages and dialogs in ${locale}`, async ({ page }) => {
    await setLocale(page, locale);
    for (const route of ["/", "/projects/", "/contacts/"]) {
      await page.goto(route);
      if (route === "/projects/")
        await expect(
          page.getByRole("heading", { name: locales[locale].projects }),
        ).toBeVisible();
      if (route === "/contacts/")
        await expect(
          page.getByRole("heading", { name: locales[locale].contacts }),
        ).toBeVisible();
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.evaluate(() =>
        document.getAnimations().forEach((animation) => {
          if (animation.effect?.getComputedTiming().endTime !== Infinity)
            animation.finish();
        }),
      );
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(
        results.violations,
        `${locale} ${route}: ${JSON.stringify(results.violations, null, 2)}`,
      ).toEqual([]);
    }

    await page.getByRole("button", { name: locales[locale].cv }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    const cv = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(
      cv.violations,
      `${locale} CV: ${JSON.stringify(cv.violations, null, 2)}`,
    ).toEqual([]);
    await page.keyboard.press("Escape");
    await page.goto("/");
    await page.getByRole("button", { name: /^meetbadi\.com/ }).click();
    await expect(
      page.getByRole("dialog", { name: "meetbadi.com" }),
    ).toBeVisible();
    const project = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(
      project.violations,
      `${locale} project: ${JSON.stringify(project.violations, null, 2)}`,
    ).toEqual([]);
    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: locales[locale].select }).click();
    await expect(page.getByRole("listbox")).toBeVisible();
    const language = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(
      language.violations,
      `${locale} language selector: ${JSON.stringify(language.violations, null, 2)}`,
    ).toEqual([]);
    await page.keyboard.press("Escape");
    await page
      .getByRole("button", { name: /Command Menu|Командне меню|Командно меню/ })
      .click();
    await expect(page.getByRole("dialog")).toBeVisible();
    const command = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(
      command.violations,
      `${locale} command menu: ${JSON.stringify(command.violations, null, 2)}`,
    ).toEqual([]);
  });
}

for (const width of [320, 390, 430]) {
  test(`mobile end-to-end flow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await setLocale(page, "en");
    await page.goto("/");
    await expectNoOverflow(page);
    await page.getByRole("button", { name: locales.en.menu }).click();
    await expectNoOverflow(page);
    const mobileMenu = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(
      mobileMenu.violations,
      `${width}px menu: ${JSON.stringify(mobileMenu.violations, null, 2)}`,
    ).toEqual([]);
    await page
      .getByRole("button", { name: `UA — ${locales.en.switchTo} Українська` })
      .click();
    await expect(page.locator("html")).toHaveAttribute("lang", "uk");
    await page
      .locator("#mobile-nav-menu")
      .getByRole("button", { name: "Проєкти" })
      .click();
    await expect(
      page.getByRole("heading", { name: locales.ua.projects }),
    ).toBeVisible();
    await page.getByRole("button", { name: /^AI та агенти/ }).click();
    await expect(page).toHaveURL(/filter=ai/);
    await expect(page.locator("article")).toHaveCount(4);
    await page
      .locator("article")
      .filter({ hasText: "meetbadi.com" })
      .getByRole("button", { name: "Деталі" })
      .click();
    await expect(
      page.getByRole("dialog", { name: "meetbadi.com" }),
    ).toBeVisible();
    await expectNoOverflow(page);
    await page.keyboard.press("Escape");
    await expect(
      page.getByRole("dialog", { name: "meetbadi.com" }),
    ).not.toBeVisible();
    await page.getByRole("button", { name: locales.ua.menu }).click();
    await page
      .locator("#mobile-nav-menu")
      .getByRole("button", { name: "Контакти" })
      .click();
    await expect(
      page.getByRole("heading", { name: locales.ua.contacts }),
    ).toBeVisible();
    await expect(page.locator("#contact-name")).toBeVisible();
    await page.locator("#contact-name").fill("Test");
    await page.locator("#contact-email").fill("test@example.invalid");
    await page.locator("#contact-message").fill("Test message");
    await expectNoOverflow(page);
    await page.getByRole("button", { name: locales.ua.cv }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await expectNoOverflow(page);
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).not.toBeVisible();
  });
}
