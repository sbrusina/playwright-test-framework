import { Page } from '@playwright/test';

export class GroupDetailsPage {

  constructor(private page: Page) {}

  async isLoaded() {
    return this.page.locator('#group-details').isVisible();
  }

}