const { test, expect } = require('@playwright/test');
const testCases = require('./testData');

test.describe('SwiftTranslator – Excel Based Test Suite', () => {

  for (const tc of testCases) {

    test(`${tc.tcId} | ${tc.name}`, async ({ page }) => {

      // 1. Open site
      await page.goto('https://www.swifttranslator.com/');
      await page.waitForLoadState('networkidle');

      // 2. Locate input & output
      const inputBox = page.getByRole('textbox');

      const outputBox = page.locator(
        'div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap'
      ).first();

      // 3. Clear & type input
      await inputBox.fill('');
      await inputBox.fill(tc.input);

      // 4. Assertion
      await expect(outputBox).toHaveText(
        tc.expected,
        { timeout: 10000 }
      );

      // 5. Console log
      console.log(`✅ ${tc.tcId} PASSED`);
    });

  }

});
