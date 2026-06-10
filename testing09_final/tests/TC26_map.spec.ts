import { test, expect, Page, Locator } from '@playwright/test';

// highlight
async function highlight(page: Page, locator: Locator) {
  await locator.waitFor({ state: 'visible', timeout: 15000 });
  await locator.scrollIntoViewIfNeeded();

  await locator.evaluate(el => {
    el.style.border = "4px solid red";
    el.style.backgroundColor = "yellow";
  });

  await page.waitForTimeout(500);
}

// scroll
async function scroll(page: Page) {
  await page.mouse.wheel(0, 400);
  await page.waitForTimeout(500);
}

test('TC26 - Verify map on search result page', async ({ page }) => {

  // B1: MỞ TRANG
  await page.goto('https://demo5.cybersoft.edu.vn/');
  await page.waitForLoadState('domcontentloaded');

  // B2: SEARCH HCM
  const location = page.locator("//p[text()='Địa điểm']/parent::div");
  await highlight(page, location);
  await location.click();

  const hcm = page.locator("//p[text()='Hồ Chí Minh']/parent::div");
  await highlight(page, hcm);
  await hcm.click();

  const searchBtn = page.locator("[aria-label='search']");
  await highlight(page, searchBtn);

  await Promise.all([
    page.waitForURL(/ho-chi-minh/),
    searchBtn.click()
  ]);

  // B3: VERIFY MAP HIỂN THỊ
  const map = page.locator("iframe");

  await highlight(page, map);
  await expect(map).toBeVisible();

  // B4: VERIFY MAP LOAD
  const mapSrc = await map.getAttribute("src");
  expect(mapSrc).toContain("google");

  // B5: SCROLL
  await scroll(page);
});