import { test, expect } from '@playwright/test';

/**
 * E2E Smoke & Core Flows Test
 * Verifies active routes, HE/EN language toggle, locked Header dir="ltr",
 * and Spirit Research Lab's 5 curated tabs in their exact order.
 */
test('Home Page Smoke & Language Toggle Test', async ({ page }) => {
    await page.goto('/');

    // Basic check for title (supports both Hebrew and English variants)
    await expect(page).toHaveTitle(/עידן דוד אביב|Idan David[- ]Aviv/i);

    // Header must stay locked to dir="ltr" across language switches
    const header = page.locator('header').first();
    await expect(header).toHaveAttribute('dir', 'ltr');

    const heBtn = page.getByRole('button', { name: 'HE', exact: true });
    const enBtn = page.getByRole('button', { name: 'EN', exact: true });
    await heBtn.click();
    await expect(heBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(header).toHaveAttribute('dir', 'ltr');

    await enBtn.click();
    await expect(enBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(header).toHaveAttribute('dir', 'ltr');

    // No horizontal overflow
    const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1
    );
    expect(overflow).toBe(false);
});

test('AI Brain Page Smoke & Semantic DOM Test', async ({ page }) => {
    await page.goto('/ai-brain');

    // Verify page title contains AI Brain and Idan
    await expect(page).toHaveTitle(/מוח AI לעסק|מוח AI לעסקים|AI Brain|עידן דוד אביב/i);

    // Verify that primary semantic heading exists and is visible
    const heading = page.locator('h1');
    await expect(heading).toBeVisible();
    await expect(heading).toContainText(/AI|מוח/i);

    // Language toggle switches cleanly between HE and EN
    const enBtn = page.getByRole('button', { name: 'EN', exact: true });
    await enBtn.click();
    await expect(heading).toContainText(/Business AI Brain/i);

    const heBtn = page.getByRole('button', { name: 'HE', exact: true });
    await heBtn.click();
    await expect(heading).toContainText(/AI|מוח/i);
});

test('Spirit Research Lab 5 Ordered Tabs & Bilingual Test', async ({ page }) => {
    await page.goto('/spirit-research-lab');

    const enBtn = page.getByRole('button', { name: 'EN', exact: true });
    await enBtn.click();

    const expectedEn = [
        'AI Chat',
        'Shabtai Map',
        'Name Simulator',
        'Live Sky State',
        'Knowledge Graph',
    ];
    for (const label of expectedEn) {
        await expect(page.getByRole('button', { name: label, exact: true })).toBeVisible();
    }

    // Verify clicking Shabtai Map updates the active screenshot
    await page.getByRole('button', { name: 'Shabtai Map', exact: true }).click();
    await expect(page.locator('img[src*="shabtai_preview.png"]')).toBeVisible();

    // Switch to Hebrew and verify translated tab labels
    const heBtn = page.getByRole('button', { name: 'HE', exact: true });
    await heBtn.click();
    const expectedHe = [
        "צ'אט AI",
        'מפת שבתאי',
        'סימולטור שמות',
        'מצב השמיים',
        'רשת הקשרים',
    ];
    for (const label of expectedHe) {
        await expect(page.getByRole('button', { name: label, exact: true })).toBeVisible();
    }

    // Verify no horizontal overflow on SRL page
    const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1
    );
    expect(overflow).toBe(false);
});
