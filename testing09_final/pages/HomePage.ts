import { Page, expect } from '@playwright/test'

export class HomePage {
  readonly page: Page

  constructor(page: Page) {
    this.page = page
  }

  async goto() {
    await this.page.goto('https://demo5.cybersoft.edu.vn/')
    await this.page.waitForLoadState('domcontentloaded')
  }

  async clickHoChiMinhRoom() {
    const location = this.page.locator("text=/Hồ Chí Minh|Ho Chi Minh/i").first()

    await expect(location).toBeVisible()

    await location.click()

    await this.page.waitForSelector("a[href*='room-detail']", {
      state: 'visible',
      timeout: 15000
    })
  }
}