import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const path of ['/examples/form/', '/examples/knowledge-base/']) {
  for (const width of [320, 390, 768, 1440]) {
    test(`${path} bez przepełnienia przy ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      const failures = [];
      page.on('pageerror', error => failures.push(error.message));
      page.on('response', response => { if (response.status() >= 400) failures.push(`${response.status()} ${response.url()}`); });
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      expect(failures).toEqual([]);
    });
  }
  test(`${path} automatyczny audyt axe`, async ({ page }) => {
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    expect(violations).toEqual([]);
  });
}

test('formularz waliduje, pokazuje tekst i umożliwia edycję i czyszczenie', async ({ page }) => {
  await page.goto('/examples/form/');
  await page.getByRole('button', { name: 'Pokaż podsumowanie' }).click();
  await expect(page.locator('#topic')).toBeFocused();
  await expect(page.locator('#topic')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.locator('#topic-error')).toHaveText('Wpisz temat pytania.');
  await page.locator('#topic').fill('<img src=x onerror=alert(1)>');
  await page.locator('#question').fill('Przykładowe pytanie');
  await page.getByRole('button', { name: 'Pokaż podsumowanie' }).click();
  await expect(page.locator('#summary-title')).toBeFocused();
  await expect(page.locator('#summary-topic')).toHaveText('<img src=x onerror=alert(1)>');
  await expect(page.locator('#summary-topic img')).toHaveCount(0);
  await page.getByRole('button', { name: 'Wróć do edycji' }).click();
  await expect(page.locator('#topic')).toBeFocused();
  await page.getByRole('button', { name: 'Wyczyść' }).click();
  await expect(page.locator('#topic')).toHaveValue('');
});
