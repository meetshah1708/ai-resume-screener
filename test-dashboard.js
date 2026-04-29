import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  await page.goto('http://localhost:8080/dashboard');

  // Wait for the Dashboard to load and verify the elements
  await page.waitForTimeout(2000);

  // Try to upload a file and fill job description to enable candidate ranking
  try {
      console.log('Testing interactions...');

      // Select the job title input
      await page.fill('input[name="title"]', 'Software Engineer');

      // Upload some dummy files? Hard in headless test without a real file.
      // We can take a screenshot anyway.
  } catch (e) {
      console.log('Could not interact', e);
  }

  await page.screenshot({ path: 'dashboard.png' });
  await browser.close();
})();
