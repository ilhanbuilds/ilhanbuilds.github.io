import { expect, test } from '@playwright/test';

const projectGalleryCounts = [
  ['mouseguardml', 6],
  ['kuduzllm', 5],
  ['kupcoz', 17],
  ['secureface', 2],
  ['deepfake-detection', 1],
  ['bilekten', 5],
  ['racker', 13],
  ['lina', 4],
  ['kutlumi', 4],
  ['dinocore', 1],
  ['hcjeditor', 1],
  ['calculator', 1],
  ['idleoyun', 5],
] as const;

for (const prefix of ['', '/en']) {
  test(`chronology and all gallery counts remain approved ${prefix || 'tr'}`, async ({
    page,
  }) => {
    test.setTimeout(90_000);
    await page.goto(`${prefix}/work/`);
    const paths = await page
      .locator('.project-card[data-project]')
      .evaluateAll((cards) =>
        cards.map(
          (card) =>
            card.querySelector<HTMLAnchorElement>('h3 a')?.pathname ??
            card.querySelector<HTMLAnchorElement>('a[href*="/work/"]')
              ?.pathname,
        ),
      );
    expect(paths).toEqual(
      projectGalleryCounts.map(([slug]) => `${prefix}/work/${slug}/`),
    );
    for (const [slug, count] of projectGalleryCounts) {
      await page.goto(`${prefix}/work/${slug}/`);
      await expect(page.locator('.gallery-image-link')).toHaveCount(count);
    }
  });

  test(`project evidence keeps datasets and capabilities distinct ${prefix || 'tr'}`, async ({
    page,
  }) => {
    await page.goto(`${prefix}/work/deepfake-detection/`);
    const comparisons = page.locator('[data-project-evaluation] article');
    await expect(comparisons).toHaveCount(2);
    await expect(comparisons.nth(0)).toContainText('EfficientNet-B0 V3 Robust');
    await expect(comparisons.nth(0)).toContainText(
      prefix ? '99.635%' : '%99,635',
    );
    await expect(comparisons.nth(0)).toContainText(
      prefix ? '20,000' : '20.000',
    );
    await expect(comparisons.nth(1)).toContainText('VIDEO-HOLDOUT');
    await expect(comparisons.nth(1)).toContainText('518');
    await expect(comparisons.nth(1)).toContainText(
      prefix ? '97.4903%' : '%97,4903',
    );
    await expect(comparisons.nth(1)).toContainText(
      prefix ? '0.97207' : '0,97207',
    );
    await expect(comparisons.nth(1)).toContainText(prefix ? '6.23' : '6,23');
    await expect(comparisons.locator('img')).toHaveCount(0);
    await page.goto(`${prefix}/work/kupcoz/`);
    const catalog = page.locator('[data-project-catalog] dl');
    await expect(catalog.locator('dd')).toHaveText(['50', '49', '49', '34']);
    await expect(catalog.locator('dt')).toHaveText(
      prefix
        ? [
            'Puzzle models',
            'Solvers',
            'Solution guides',
            'Physical color editors',
          ]
        : [
            'Bulmaca modeli',
            'Çözücü',
            'Çözüm rehberi',
            'Fiziksel renk editörü',
          ],
    );
  });

  test(`profile contacts and certificate are grouped with their records ${prefix || 'tr'}`, async ({
    page,
  }) => {
    await page.goto(`${prefix}/about/#contact`);
    const profile = page.locator('.profile-sidebar');
    const addresses = profile.locator('#contact a');
    await expect(addresses).toHaveText([
      'kilicilhan.75@gmail.com',
      'ilhanbuilds@gmail.com',
    ]);
    await expect(
      profile.getByRole('link', { name: 'LinkedIn' }),
    ).toHaveAttribute('href', 'https://www.linkedin.com/in/ilhan-kilic');
    const resume = profile.locator(`a[href="${prefix}/resume/"]`);
    await expect(resume).toHaveCount(1);
    await expect(resume).not.toHaveAttribute('download', '');
    const portrait = await profile.locator('.about-portrait').boundingBox();
    const contact = await profile.locator('#contact').boundingBox();
    expect(contact!.y).toBeGreaterThan(portrait!.y + portrait!.height);
    const certificate = page
      .locator('.learning-record')
      .filter({ hasText: 'Odoo Technical Workshop' });
    await expect(certificate.locator('.gallery-image-link')).toHaveCount(1);
    await expect(
      page
        .locator('.learning-record')
        .filter({ hasText: 'Siber Vatan' })
        .locator('img'),
    ).toHaveCount(0);
  });
}
