import { Page } from '@playwright/test';

export class SearchPage {

  constructor(private page: Page) {}

  async open() {
    await this.page.goto('https://gruppenplatz.healthycloud.de/HC_GP_Public_Pages/');
  }

  async enterLocation(location: string) {
    await this.page.fill('#b4-b2-b1-Input_SearchText', location);
  }

  async clickSearch() {
    await this.page.click('#b4-b1-b1-Column2 button');
  }

  results() {
    return this.page.locator('#b4-b1-b18-SidebarContainer');
  }

}