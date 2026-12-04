const {defineConfig, devices} = require('@playwright/test');
const path = require('node:path');
module.exports=defineConfig({
  testDir:'.',
  testMatch:['**/frame-visual.spec.cjs'],
  timeout:40000,
  expect:{timeout:10000},
  retries:1,
  workers:1,
  reporter:[['list'],['html',{outputFolder:'playwright-report',open:'never'}]],
  use:{
    ...devices['Desktop Chrome'],
    headless:true,
    launchOptions:{channel:'chrome'},
    baseURL:'http://127.0.0.1:8765',
    actionTimeout:10000,
    screenshot:'only-on-failure',
    trace:'retain-on-failure'
  },
  webServer:{
    command:'python3 -m http.server 8765 --bind 127.0.0.1',
    cwd:path.join(__dirname,'..'),
    url:'http://127.0.0.1:8765/index.html',
    reuseExistingServer:false,
    timeout:30000
  },
  outputDir:'test-results'
});