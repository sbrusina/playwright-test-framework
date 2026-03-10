import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    baseURL: 'https://gruppenplatz.healthycloud.de/HC_GP_Public_Pages',
    headless: true
  },

  testDir: './tests',

  reporter: [['html']]
});