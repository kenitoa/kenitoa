import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4178';
export default defineConfig({
  testDir: './tests',
  workers: 1,
  use: {
    baseURL,
    viewport: {width:1440,height:900},
    launchOptions: {args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']},
  },
  webServer: {
    command: 'python -m http.server 4178 --bind 127.0.0.1 --directory docs',
    url: baseURL+'/workstation.js',
    reuseExistingServer: !process.env.CI,
  },
});
