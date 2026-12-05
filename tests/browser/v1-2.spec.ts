import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const prefix of ['', '/en']) {
  test(`carousel controls, loop, focus, height and reduced motion ${prefix || 'tr'}`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`${prefix}/`);
    const root = page.locator('[data-showcase]');
    await root.scrollIntoViewIfNeeded();
    await expect(root.locator('h3')).toHaveText([
      'Racker',
      'KüpÇöz',
      'SecureFace',
    ]);
    await expect(root).toHaveAttribute('data-index', '0');
    await expect(root).toHaveAttribute('data-playing', 'false');
    const h = (await root.boundingBox())!.height;
    for (const index of [1, 2, 0]) {
      await root.locator('[data-next]').click();
      await expect(root).toHaveAttribute('data-index', String(index));
      expect((await root.boundingBox())!.height).toBeCloseTo(h, 1);
    }
    await root.locator('[data-prev]').click();
    await expect(root).toHaveAttribute('data-index', '2');
    await root.locator('[data-dot="1"]').click();
    await expect(root).toHaveAttribute('data-index', '1');
    await expect(root.locator('[data-slide][aria-hidden="true"]')).toHaveCount(
      2,
    );
    for (const slide of await root
      .locator('[data-slide][aria-hidden="true"]')
      .all())
      expect(await slide.evaluate((e) => (e as HTMLElement).inert)).toBe(true);
    await expect(
      root.locator(
        '[data-slide][aria-hidden="false"] a[href="https://ilhanbuilds.github.io/KupCoz/"]',
      ),
    ).toBeVisible();
    await expect(page.locator('.currently')).toHaveCount(0);
  });
  test(`resume preview never auto-downloads and About career data is verified ${prefix || 'tr'}`, async ({
    page,
  }) => {
    let downloads = 0;
    page.on('download', () => downloads++);
    await page.goto(`${prefix}/resume/`);
    const preview = page.locator('.resume-document');
    const image = preview.locator('img');
    await expect(image).toBeVisible();
    await expect(image).toHaveAttribute(
      'src',
      new RegExp(`resume-${prefix ? 'en' : 'tr'}`),
    );
    expect(downloads).toBe(0);
    const pdf = `/documents/Ilhan_Kilic_CV_${prefix ? 'EN_' : ''}Portfolyo.pdf`;
    await expect(page.locator('.resume-heading a[download]')).toHaveAttribute(
      'href',
      pdf,
    );
    await expect(preview).toHaveAttribute('href', pdf);
    await expect(
      page.locator('.resume-options a[target="_blank"]'),
    ).toHaveAttribute('href', pdf);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute(
      'href',
      `https://ilhanbuilds.github.io${prefix}/resume/`,
    );
    await expect(page.locator('a[aria-current=page]').last()).toContainText(
      prefix ? 'English' : 'Türkçe',
    );
    await page.goto(`${prefix}/about/`);
    await expect(page.locator('#experience')).toContainText('UR-GE Yazılım');
    await expect(page.locator('#experience')).toContainText('2025');
    await expect(page.locator('#education')).toContainText('2027');
    await expect(page.locator('#focus li')).toHaveCount(4);
    await expect(page.locator('#focus a,#focus button')).toHaveCount(0);
    await expect(page.locator('#certificates')).toContainText(
      'Odoo Technical Workshop',
    );
    await expect(page.locator('#certificates')).toContainText(
      prefix ? 'Training in progress' : 'Eğitim devam ediyor',
    );
    await expect(page.locator('#certificates')).not.toContainText(
      /No certificate has been awarded|Henüz sertifika almadım/,
    );
    await page.locator('#certificate-preview .gallery-image-link').click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).not.toBeVisible();
    await expect(
      page.locator('#certificate-preview .gallery-image-link'),
    ).toBeFocused();
    await page.locator('.profile-nav a[href="#education"]').click();
    await expect
      .poll(
        async () =>
          await page
            .locator('.profile-nav a[aria-current]')
            .getAttribute('href'),
      )
      .toBe('#education');
    const audit = await new AxeBuilder({ page }).analyze();
    expect(audit.violations).toEqual([]);
  });
  test(`KüpÇöz old paths preserve locale query and fragment ${prefix || 'tr'}`, async ({
    page,
  }) => {
    await page.goto(`${prefix}/work/rubikrl/?source=legacy#screens`);
    await expect(page).toHaveURL(
      `${prefix}/work/kupcoz/?source=legacy#screens`,
    );
    await expect(page.locator('h1')).toHaveText('KüpÇöz');
    await expect(page.locator('.gallery-image-link')).toHaveCount(17);
    await expect(page.locator('main')).toContainText('50');
    await expect(page.locator('main')).toContainText('49');
    await expect(page.locator('main')).toContainText('34');
    await expect(
      page.locator('a[href="https://github.com/ilhanbuilds/KupCoz"]'),
    ).toHaveCount(0);
  });
  test(`mobile About section links stay balanced ${prefix || 'tr'}`, async ({
    page,
  }) => {
    await page.goto(`${prefix}/about/`);
    await page.evaluate(() => document.fonts.ready);
    for (const width of [320, 360, 390, 412, 540]) {
      await page.setViewportSize({ width, height: 844 });
      const rows = await page.locator('.profile-nav a').evaluateAll((links) => {
        const counts = new Map<number, number>();
        for (const link of links) {
          const { top, height } = link.getBoundingClientRect();
          if (height < 44 || link.scrollWidth > link.clientWidth) return [];
          counts.set(top, (counts.get(top) ?? 0) + 1);
        }
        return [...counts.values()];
      });
      expect(rows, `${width}px`).toEqual([3, 2]);
    }
  });
  test(`published product intros omit private source labels ${prefix || 'tr'}`, async ({
    page,
  }) => {
    for (const slug of ['racker', 'kupcoz']) {
      await page.goto(`${prefix}/work/${slug}/`);
      const intro = page.locator('.detail-intro');
      await expect(intro).not.toContainText(/Kapalı kaynak|Private source/);
      const githubLinks = await intro
        .locator('a[href^="https://github.com/"]')
        .evaluateAll((links) => links.map((link) => link.getAttribute('href')));
      expect(githubLinks).toEqual(
        slug === 'racker'
          ? ['https://github.com/ilhanbuilds/Racker-Legal']
          : [],
      );
    }
  });
}

test('carousel autoplay pauses for hover, focus, explicit pause and visibility', async ({
  page,
}) => {
  test.setTimeout(60000);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const root = page.locator('[data-showcase]');
  await root.scrollIntoViewIfNeeded();
  await page.mouse.move(1, 1);
  await expect(root).toHaveAttribute('data-playing', 'true');
  await expect(root).toHaveAttribute('data-index', '1', { timeout: 9000 });
  await root.hover();
  await expect(root).toHaveAttribute('data-playing', 'false');
  await root.locator('[data-play]').click();
  await expect(root.locator('[data-play]')).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await page.mouse.move(1, 1);
  await page.locator('.wordmark').focus();
  await expect(root).toHaveAttribute('data-playing', 'false');
  await root.locator('[data-play]').click();
  await page.mouse.move(1, 1);
  await page.locator('.wordmark').focus();
  await expect(root).toHaveAttribute('data-playing', 'true');
  await page.evaluate(() => scrollTo(0, 0));
  await expect(root).toHaveAttribute('data-playing', 'false');
});

test('carousel supports touch swipe and non-JavaScript project links', async ({
  page,
  browser,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const root = page.locator('[data-showcase]');
  await root.scrollIntoViewIfNeeded();
  await root.dispatchEvent('pointerdown', {
    pointerType: 'touch',
    clientX: 300,
    clientY: 300,
  });
  await root.dispatchEvent('pointerup', {
    pointerType: 'touch',
    clientX: 80,
    clientY: 305,
  });
  await expect(root).toHaveAttribute('data-index', '1');
  const context = await browser.newContext({ javaScriptEnabled: false });
  const raw = await context.newPage();
  await raw.goto('/');
  for (const slug of ['racker', 'kupcoz', 'secureface'])
    await expect(
      raw.locator(`.showcase-slide a[href="/work/${slug}/"]`).first(),
    ).toBeVisible();
  await context.close();
});

test('cube face gestures turn legal layers; background, zoom and cancel preserve state', async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/demos/cube.html');
  const cube = page.locator('.cube'),
    stage = page.locator('.stage');
  await expect(cube).toHaveAttribute('data-ready', 'true');
  const initial = await cube.getAttribute('data-state');
  // A rendered front sticker is the actual hit target; no synthetic state mutation.
  const sticker = page.locator('.sticker[data-slot="40"]');
  const box = await sticker.boundingBox();
  expect(box).not.toBeNull();
  const x = box!.x + box!.width / 2,
    y = box!.y + box!.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 65, y + 8, { steps: 8 });
  await page.mouse.up();
  await expect(cube).not.toHaveAttribute('data-state', initial!);
  const moved = await cube.getAttribute('data-state');
  for (let c = 0; c < 6; c++)
    expect([...moved!].filter((v) => v === String(c))).toHaveLength(9);
  await expect(page.locator('.sticker')).toHaveCount(54);
  const camera = await cube.getAttribute('data-camera');
  const bounds = await stage.boundingBox();
  await page.mouse.move(bounds!.x + 20, bounds!.y + 30);
  await page.mouse.down();
  await page.mouse.move(bounds!.x + 90, bounds!.y + 50, { steps: 5 });
  await page.mouse.up();
  await expect(cube).not.toHaveAttribute('data-camera', camera!);
  await expect(cube).toHaveAttribute('data-state', moved!);
  await stage.hover({ position: { x: 30, y: 30 } });
  if (isMobile) await stage.press('+');
  else await page.mouse.wheel(0, -150);
  await expect(cube).toHaveAttribute('data-state', moved!);
  await stage.dispatchEvent('pointerdown', {
    pointerId: 20,
    pointerType: 'touch',
    button: 0,
    clientX: 20,
    clientY: 20,
  });
  await stage.dispatchEvent('pointercancel', {
    pointerId: 20,
    pointerType: 'touch',
  });
  await expect(cube).toHaveAttribute('data-state', moved!);
  await page.locator('#reset').click();
  await expect(cube).toHaveAttribute('data-state', initial!);
  await expect(
    page.locator('#shuffle,#notation,#turn-buttons,button[data-camera]'),
  ).toHaveCount(0);
});

test('cube drags stay reversible at multiple camera angles and preserve all sticker colors', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/demos/cube.html');
  const cube = page.locator('.cube'),
    stage = page.locator('.stage');
  await expect(cube).toHaveAttribute('data-ready', 'true');
  for (let angle = 0; angle < 3; angle++) {
    await page.locator('#reset').click();
    for (let step = 0; step < angle * 2; step++)
      await stage.press('ArrowRight');
    const initial = await cube.getAttribute('data-state');
    const hit = await page.locator('.sticker').evaluateAll((elements) => {
      for (const tile of elements) {
        const r = tile.getBoundingClientRect(),
          x = r.x + r.width / 2,
          y = r.y + r.height / 2;
        if (r.width > 10 && document.elementFromPoint(x, y) === tile)
          return { x, y };
      }
      return null;
    });
    expect(hit).not.toBeNull();
    const drag = async (direction: number) => {
      await page.mouse.move(hit!.x, hit!.y);
      await page.mouse.down();
      await page.mouse.move(hit!.x + direction * 60, hit!.y, { steps: 7 });
      await page.mouse.up();
      await expect(cube).toHaveAttribute('data-turning', 'false');
    };
    await drag(1);
    await expect(cube).not.toHaveAttribute('data-state', initial!);
    await drag(-1);
    await expect(cube).toHaveAttribute('data-state', initial!);
    await expect(page.locator('.sticker')).toHaveCount(54);
  }
});

test('trusted mobile touch turns a cube layer and reset remains accessible', async ({
  page,
  context,
  browserName,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/demos/cube.html');
  const cube = page.locator('.cube');
  await expect(cube).toHaveAttribute('data-ready', 'true');
  const initial = await cube.getAttribute('data-state');
  if (browserName === 'chromium') {
    const cdp = await context.newCDPSession(page);
    await cdp.send('Emulation.setTouchEmulationEnabled', {
      enabled: true,
      maxTouchPoints: 1,
    });
    const r = await page.locator('.sticker[data-slot="40"]').boundingBox();
    const x = r!.x + r!.width / 2,
      y = r!.y + r!.height / 2;
    await cdp.send('Input.dispatchTouchEvent', {
      type: 'touchStart',
      touchPoints: [{ x, y }],
    });
    await cdp.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [{ x: x + 60, y: y + 6 }],
    });
    await cdp.send('Input.dispatchTouchEvent', {
      type: 'touchEnd',
      touchPoints: [],
    });
    await expect(cube).not.toHaveAttribute('data-state', initial!);
  } else {
    await page.locator('.stage').press('f');
    await expect(cube).not.toHaveAttribute('data-state', initial!);
  }
  if (browserName === 'chromium') await page.locator('#reset').click();
  else await page.locator('#reset').tap();
  await expect(cube).toHaveAttribute('data-state', initial!);
});
