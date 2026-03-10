import { test, expect } from '@playwright/test';
import { SearchPage } from '../../pages/SearchPage';
import { ResultsComponent } from '../../pages/ResultsComponent';
import { testLocations } from '../../utils/testData';

test('User searches therapy group and opens details', async ({ page }) => {

  const searchPage = new SearchPage(page);
  const results = new ResultsComponent(page);

  await searchPage.open();

  await searchPage.enterLocation(testLocations.city);
  await searchPage.clickSearch();

  await expect(searchPage.results().first()).toBeVisible();

  await expect(results.results()).toHaveCount(2);

});