import { Page } from '@playwright/test';

export class ResultsComponent {

  constructor(private page: Page) {}

  results() {
    return this.page.locator('[id*="ResultListContainer"]');
  }

  async clickFirstResult() {
    await this.results().first().click();
  }

}