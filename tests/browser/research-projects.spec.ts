import { expect, test } from '@playwright/test';

for (const [locale, prefix] of [
  ['tr', ''],
  ['en', '/en'],
] as const) {
  test(`research projects show approved evidence and localized galleries (${locale})`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const slug of ['mouseguardml', 'kuduzllm']) {
      const url = `${prefix}/work/${slug}/`;
      await page.goto(url);
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        `https://ilhanbuilds.github.io${url}`,
      );
      await expect(page.locator('.language')).toHaveAttribute(
        'href',
        `${locale === 'tr' ? '/en' : ''}/work/${slug}/`,
      );
      await expect(page.locator('.detail-cover img')).toHaveAttribute(
        'src',
        new RegExp(`${slug}-cover-${locale}\\.`),
      );
      await expect(page.locator('.detail-title img')).toBeVisible();
      await expect(page.locator('.detail-summary')).toContainText(
        'Eda Karakoç',
      );
      await expect(page.locator('iframe')).toHaveCount(0);
      const evidence = page.locator('[data-research-results]');
      const gallery = page.locator('[data-gallery]').first();
      if (slug === 'mouseguardml') {
        await expect(evidence).toContainText('738');
        await expect(evidence).toContainText(
          locale === 'tr' ? '%99,73' : '99.73%',
        );
        await expect(evidence).toContainText(
          locale === 'tr' ? '%99,55' : '99.55%',
        );
        await expect(page.locator('.prose')).toContainText('265');
        await expect(page.locator('.prose')).toContainText(
          locale === 'tr' ? '51.926' : '51,926',
        );
        await expect(gallery.locator('img').nth(0)).toHaveAttribute(
          'src',
          /home-tr\./,
        );
        await expect(gallery.locator('img').nth(1)).toHaveAttribute(
          'src',
          /home-en\./,
        );
      } else {
        await expect(evidence.locator('dt')).toHaveText(
          locale === 'tr'
            ? ['Alternatif aşı şeması kabulü', 'Katı tam eşleşme']
            : ['Alternative vaccine schedule accepted', 'Strict exact match'],
        );
        await expect(evidence).toContainText('85/92');
        await expect(evidence).toContainText('78/92');
        await expect(gallery.locator('a')).toHaveCount(4);
        await expect(
          gallery.locator('.screenshot-grid figcaption').last(),
        ).toContainText('V6.0');
        await expect(page.locator('[data-gallery]')).toHaveCount(1);
        await expect(page.locator('main')).not.toContainText(
          /Research Studio/i,
        );
      }
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(390);
      const first = gallery.locator('.gallery-image-link').first();
      await first.click();
      const dialog = gallery.getByRole('dialog');
      await expect(dialog).toBeVisible();
      await dialog.locator('[data-gallery-next]').click();
      await expect(dialog.locator('[data-gallery-count]')).toContainText('2');
      await page.keyboard.press('Escape');
      await expect(dialog).not.toBeVisible();
      await expect(first).toBeFocused();
    }
  });
}
