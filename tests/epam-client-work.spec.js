// @ts-check
const { test, expect } = require('@playwright/test');

/**
 * Test Suite: EPAM Client Work Navigation
 *
 * Scenario:
 * 1. Navigate to https://www.epam.com/
 * 2. Select "Services" from the header menu
 * 3. Click the "Explore Our Client Work" link
 * 4. Verify that the "Client Work" text is visible on the page
 */
test.describe('EPAM - Client Work Navigation', () => {
  test('should navigate to Client Work page via Services menu', async ({ page }) => {

    // Step 1: Navigate to EPAM homepage
    await page.goto('https://www.epam.com/');
    await expect(page).toHaveTitle(/EPAM/);
    console.log('✅ Step 1: Navigated to https://www.epam.com/');

    // Step 2: Select "Services" from the header menu
    // The Services button is in the hamburger/mobile nav and uses dispatchEvent due to
    // the element being technically outside the visible viewport in some browser sizes
    const servicesButton = page.locator('[aria-label="Services"][role="button"]').first();
    await servicesButton.dispatchEvent('click');
    await page.waitForTimeout(1000);

    // Verify the Services menu expanded
    const servicesExpanded = page.locator('[aria-label="Services"][aria-expanded="true"]').first();
    await expect(servicesExpanded).toBeVisible({ timeout: 5000 });
    console.log('✅ Step 2: "Services" menu expanded in the header');

    // Step 3: Click the "Explore Our Client Work" link
    const exploreClientWorkLink = page.locator('a:has-text("Explore Our Client Work")').first();
    await exploreClientWorkLink.dispatchEvent('click');
    await page.waitForURL('**/services/client-work', { timeout: 10000 });
    console.log('✅ Step 3: Clicked "Explore Our Client Work" link');

    // Step 4: Verify that the "Client Work" text is visible on the page
    await expect(page).toHaveURL(/services\/client-work/);
    await expect(page).toHaveTitle(/Client Work/);

    // Verify the text "Client Work" is present in the page body
    const clientWorkHeading = page.getByText('Client Work', { exact: false }).first();
    await expect(clientWorkHeading).toBeVisible({ timeout: 5000 });
    console.log('✅ Step 4: "Client Work" text is visible on the page');
  });
});
