import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

async function files(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (
    await Promise.all(
      entries.map((entry) =>
        entry.isDirectory()
          ? files(join(dir, entry.name))
          : join(dir, entry.name),
      ),
    )
  ).flat();
}

const researchAssets = JSON.parse(
  await readFile('tests/fixtures/approved-v1.3.0-assets.json', 'utf8'),
);

test('approved source assets match their hashes and no audit assets are added', async () => {
  const { sha256 } = JSON.parse(
    await readFile('tests/fixtures/approved-v1.2.0-assets.json', 'utf8'),
  );
  const normalized = (path) => path.replaceAll('\\', '/');
  const publicMedia = (await files('public')).filter((path) =>
    /\.(png|webp|jpe?g|svg|ico|pdf|avif|gif)$/i.test(path),
  );
  for (const [path, { sha256: digest }] of Object.entries(researchAssets)) {
    assert.equal(Object.hasOwn(sha256, path), false, path);
    sha256[path] = digest;
  }
  assert.deepEqual(
    [...(await files('src/assets')), ...publicMedia].map(normalized).sort(),
    Object.keys(sha256).sort(),
  );
  for (const [path, hash] of Object.entries(sha256)) {
    assert.equal(
      createHash('sha256')
        .update(await readFile(path))
        .digest('hex'),
      hash,
      path,
    );
  }
});

test('build excludes rejected projects and audit materials', async () => {
  const rejected = /arduino-guvenlik|film-tavsiye|labverse|projectaudit/i;
  for (const path of await files('dist')) {
    assert.doesNotMatch(path, rejected);
    if (/\.(html|xml)$/.test(path))
      assert.doesNotMatch(await readFile(path, 'utf8'), rejected, path);
  }
});

test('build contains only the approved project routes in both languages', async () => {
  const slugs = [
    'idleoyun',
    'calculator',
    'hcjeditor',
    'dinocore',
    'kutlumi',
    'lina',
    'racker',
    'bilekten',
    'deepfake-detection',
    'secureface',
    'kupcoz',
    'kuduzllm',
    'mouseguardml',
    'rubikrl',
  ];
  for (const base of ['dist/work', 'dist/en/work', 'dist/tr/work']) {
    const dirs = (await readdir(base, { withFileTypes: true }))
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name);
    assert.deepEqual(dirs.sort(), [...slugs].sort());
  }
});

test('published text and metadata exclude secrets', async () => {
  const forbidden = [
    /github_pat_\w+/,
    /ghp_[a-zA-Z0-9]{30,}/,
    /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
  ];
  const paths = await files('dist');
  for (const path of paths.filter((path) =>
    /\.(html|xml|js|json|txt|css)$/.test(path),
  )) {
    const text = await readFile(path, 'utf8');
    for (const pattern of forbidden)
      assert.equal(pattern.test(text), false, `${path}: ${pattern}`);
    assert.equal(
      /(?:href|src)=["'](?:undefined|null|#["'])/.test(text),
      false,
      path,
    );
  }
});

test('sitemap has all 34 indexable pages and excludes error pages', async () => {
  const xml = await readFile('dist/sitemap-0.xml', 'utf8');
  assert.equal((xml.match(/<loc>/g) ?? []).length, 34);
  assert.equal(xml.includes('404'), false);
  assert.equal(xml.includes('/journey/'), false);
  assert.equal(xml.includes('https://ilhanbuilds.github.io/tr/'), false);
  assert.ok(xml.includes('https://ilhanbuilds.github.io/en/work/racker/'));
  for (const slug of ['kuduzllm', 'mouseguardml'])
    for (const prefix of ['', '/en'])
      assert.ok(
        xml.includes(
          `<loc>https://ilhanbuilds.github.io${prefix}/work/${slug}/</loc>`,
        ),
      );
});

test('approved CVs are byte-identical to the reviewed one-page phone-free originals', async () => {
  const approved = {
    'Ilhan_Kilic_CV_Portfolyo.pdf':
      '58f828fffb5220c9b6365c68819e4f3d16d8fe06aad1c62092ffea10f28222cc',
    'Ilhan_Kilic_CV_EN_Portfolyo.pdf':
      '46e0c211d1c55eaf709a559153357d32c86e9658e3c2cbf8dae9ee5e546edaf9',
  };
  for (const root of ['public', 'dist']) {
    assert.deepEqual(
      (await readdir(`${root}/documents`)).sort(),
      Object.keys(approved).sort(),
    );
  }
  for (const [name, hash] of Object.entries(approved)) {
    for (const root of ['public', 'dist']) {
      const bytes = await readFile(`${root}/documents/${name}`);
      assert.equal(bytes.toString('ascii', 0, 5), '%PDF-');
      assert.equal(
        createHash('sha256').update(bytes).digest('hex'),
        hash,
        `${root}/${name}`,
      );
    }
  }
});

test('legacy Turkish routes are noindex aliases with canonical root destinations', async () => {
  for (const path of [
    '',
    'work/',
    'journey/',
    'about/',
    'work/racker/',
    'work/secureface/',
  ]) {
    const html = await readFile(`dist/tr/${path}index.html`, 'utf8');
    assert.match(html, /name="robots" content="noindex"/);
    assert.ok(
      html.includes(
        `href="https://ilhanbuilds.github.io/${path === 'journey/' ? 'work/' : path}"`,
      ),
    );
    assert.ok(html.includes('location.search'));
    assert.ok(html.includes('location.hash'));
  }
});

test('no analytics, trackers, remote fonts or private source links in HTML', async () => {
  for (const path of (await files('dist')).filter((path) =>
    path.endsWith('.html'),
  )) {
    const html = await readFile(path, 'utf8');
    assert.equal(
      /google-analytics|googletagmanager|fonts\.googleapis|plausible\.io|hotjar/.test(
        html,
      ),
      false,
      path,
    );
    assert.equal(
      /https:\/\/github\.com\/ilhanbuilds\/(?:Racker["'/]|SecureFace|RubikRL|KupCoz|kutlumi|Bilekten)/i.test(
        html,
      ),
      false,
      path,
    );
  }
});

test('only reviewed local images are published without identifying metadata', async () => {
  const allowed = new Set([
    'idleoyun/menu.webp',
    'idleoyun/login.webp',
    'idleoyun/gameplay.webp',
    'idleoyun/market.webp',
    'idleoyun/upgrade.webp',
    'calculator/calculation.webp',
    'calculator/calculation-clean.webp',
    'deepfake/interface-anonymized.webp',
    'hcjeditor/live-preview.webp',
    'dinocore/gameplay.webp',
    'lina/dark-chat.webp',
    'lina/light-chat.webp',
    'lina/appearance.webp',
    'lina/welcome.webp',

    'personal/portrait.webp',
    'bilekten/phone-overview.webp',
    'bilekten/watch-controls.webp',
    'bilekten/watch-media.webp',
    'bilekten/watch-apps.webp',
    'bilekten/watch-camera.webp',
    'racker/overview.webp',
    'racker/android-planning.webp',
    'racker/android-tracking.webp',
    'racker/wear-os.webp',
    'racker/logo.webp',
    'racker/store/phone-watch.webp',
    'racker/store/program-builder.webp',
    'racker/store/set-tracking.webp',
    'racker/store/wear-connection.webp',
    'racker/store/wear-finish-workout.webp',
    'racker/store/wear-rest-timer.webp',
    'racker/store/wear-set-entry.webp',
    'racker/store/wear-workouts.webp',
    'racker/store/workout-start.webp',
    'kutlumi/home.webp',
    'kutlumi/create.webp',
    'kutlumi/themes.webp',
    'kutlumi/envelopes.webp',
    'secureface/upload.webp',
    'secureface/anonymization.webp',
  ]);
  const kupcoz = JSON.parse(
    await readFile('tests/fixtures/approved-kupcoz.json', 'utf8'),
  );
  for (const file of Object.keys(kupcoz.files ?? {}))
    if (file.startsWith('src/assets/images/'))
      allowed.add(file.replace('src/assets/images/', ''));
  for (const file of Object.keys(researchAssets))
    if (file.startsWith('src/assets/images/'))
      allowed.add(file.replace('src/assets/images/', ''));
  const actual = await files('src/assets/images');
  assert.deepEqual(
    actual
      .map((path) => path.replace(/\\/g, '/').replace('src/assets/images/', ''))
      .sort(),
    [...allowed].sort(),
  );
  for (const path of [
    ...actual,
    ...(await files('src/assets/covers')),
    ...(await files('dist')).filter((path) => path.endsWith('.webp')),
  ]) {
    const data = await readFile(path);
    assert.equal(data.toString('ascii', 0, 4), 'RIFF', path);
    assert.equal(data.toString('ascii', 8, 12), 'WEBP', path);
    for (let offset = 12; offset + 8 <= data.length;) {
      const chunk = data.toString('ascii', offset, offset + 4);
      assert.equal(
        ['EXIF', 'XMP ', 'ICCP'].includes(chunk),
        false,
        `${path}: ${chunk}`,
      );
      const size = data.readUInt32LE(offset + 4);
      offset += 8 + size + (size % 2);
    }
  }
  const pdfs = (await files('public'))
    .filter((path) => /\.pdf$/i.test(path))
    .map((path) => path.replace(/\\/g, '/'));
  assert.deepEqual(pdfs.sort(), [
    'public/documents/Ilhan_Kilic_CV_EN_Portfolyo.pdf',
    'public/documents/Ilhan_Kilic_CV_Portfolyo.pdf',
  ]);
});

test('only reviewed truthful promotional covers are imported; withheld face and claim artwork stays excluded', async () => {
  const approved = JSON.parse(
    await readFile('tests/fixtures/approved-covers.json', 'utf8'),
  );
  const researchCovers = Object.keys(researchAssets)
    .filter((path) => path.startsWith('src/assets/covers/'))
    .map((path) => path.replace('src/assets/covers/', ''));
  assert.deepEqual(
    (await readdir('src/assets/covers')).sort(),
    [...Object.keys(approved), ...researchCovers].sort(),
  );
  for (const [name, hash] of Object.entries(approved)) {
    const bytes = await readFile(`src/assets/covers/${name}`);
    assert.equal(createHash('sha256').update(bytes).digest('hex'), hash, name);
    const { default: sharp } = await import('sharp');
    const metadata = await sharp(bytes).metadata();
    assert.equal(
      metadata.width,
      name.startsWith('kupcoz-') ? 1920 : 1440,
      name,
    );
    assert.equal(metadata.height, name.startsWith('kupcoz-') ? 960 : 720, name);
  }
  for (const [path, target, lang] of [
    ['journey', '/work/', 'tr'],
    ['en/journey', '/en/work/', 'en'],
    ['tr/journey', '/work/', 'tr'],
  ]) {
    const html = await readFile(`dist/${path}/index.html`, 'utf8');
    assert.match(html, /name="robots" content="noindex"/);
    assert.ok(html.includes(`href="https://ilhanbuilds.github.io${target}"`));
    assert.ok(html.includes(`<html lang="${lang}">`));
    assert.ok(
      html.includes('location.search') && html.includes('location.hash'),
    );
  }
});

test('research assets retain their reviewed source dimensions and only public WebP derivatives are added', async () => {
  const { default: sharp } = await import('sharp');
  for (const [path, { width, height }] of Object.entries(researchAssets)) {
    const metadata = await sharp(path).metadata();
    assert.equal(metadata.format, 'webp', path);
    assert.equal(metadata.width, width, path);
    assert.equal(metadata.height, height, path);
    if (path.includes('/covers/')) assert.equal(width / height, 2, path);
  }
  const build = (await files('dist')).map((path) => path.replaceAll('\\', '/'));
  assert.ok(!build.some((path) => /\/studio-rules[._-]/i.test(path)));
  for (const path of build)
    assert.doesNotMatch(
      path,
      /\.(?:safetensors|pt|pth|pkl|joblib|csv|parquet|sqlite|db|xlsx|docx|ipynb|zip|npz|jsonl)$/i,
    );
  for (const prefix of ['', 'en/']) {
    for (const slug of ['kuduzllm', 'mouseguardml']) {
      const html = await readFile(
        `dist/${prefix}work/${slug}/index.html`,
        'utf8',
      );
      assert.doesNotMatch(
        html,
        /\.streamlit\.app|github\.com\/edakarakocc\/KuduzLLM|localhost|127\.0\.0\.1/i,
      );
      assert.doesNotMatch(html, /<iframe/);
      if (slug === 'kuduzllm') assert.doesNotMatch(html, /Research Studio/i);
    }
  }
});

test('brand browser assets have exact dimensions and approved slash geometry', async () => {
  const svg = await readFile('public/icons/favicon.svg', 'utf8');
  assert.match(svg, /viewBox="0 0 64 64"/);
  assert.match(svg, /fill="#007aff"/);
  assert.doesNotMatch(svg, /IB|gradient|filter|image/);
  for (const [name, width, height] of [
    ['icons/favicon-32.png', 32, 32],
    ['icons/apple-touch-icon.png', 180, 180],
    ['icons/icon-192.png', 192, 192],
    ['icons/icon-512.png', 512, 512],
    ['branding/og-image.png', 1200, 630],
    ['branding/v1.1.1/og-tr.png', 1200, 630],
    ['branding/v1.1.1/og-en.png', 1200, 630],
  ]) {
    const source = await readFile(`public/${name}`);
    assert.equal(source.subarray(1, 4).toString(), 'PNG');
    assert.equal(source.readUInt32BE(16), width);
    assert.equal(source.readUInt32BE(20), height);
    assert.deepEqual(await readFile(`dist/${name}`), source);
  }
  const manifest = JSON.parse(
    await readFile('public/site.webmanifest', 'utf8'),
  );
  assert.equal(manifest.name, 'ilhanbuilds');
  assert.deepEqual(
    manifest.icons.map((icon) => icon.sizes),
    ['192x192', '512x512'],
  );
});

test('interactive demos publish only reviewed static files and no accounts or model artifacts', async () => {
  const approved = [
    'calculator.css',
    'calculator.html',
    'calculator.js',
    'cube.html',
    'cube.js',
    'hcjeditor.html',
    'idleoyun.css',
    'idleoyun.engine.js',
    'idleoyun.html',
    'idleoyun.js',
  ];
  assert.deepEqual((await readdir('public/demos')).sort(), approved.sort());
  for (const name of approved) {
    assert.deepEqual(
      await readFile(`public/demos/${name}`),
      await readFile(`dist/demos/${name}`),
    );
    if (name.endsWith('.html'))
      assert.match(
        await readFile(`public/demos/${name}`, 'utf8'),
        /name="robots" content="noindex"/,
      );
  }
  for (const path of await files('dist')) {
    assert.doesNotMatch(path, /\.(?:pt|pth|onnx|sqlite|db|zip|enc)$/i);
    assert.doesNotMatch(path, /Oyuncular\.txt|\.env/i);
  }
});

test('official Racker screens and original cover retain approved bytes and native dimensions', async () => {
  const fixture = JSON.parse(
    await readFile('tests/fixtures/approved-racker-store.json', 'utf8'),
  );
  const { default: sharp } = await import('sharp');
  assert.equal(
    createHash('sha256')
      .update(await readFile('src/assets/images/racker/overview.webp'))
      .digest('hex'),
    fixture._originalCoverSha256,
  );
  const names = Object.keys(fixture).filter((name) => name.endsWith('.webp'));
  assert.deepEqual(
    (await readdir('src/assets/images/racker/store')).sort(),
    names.sort(),
  );
  assert.equal(names.length, 9);
  for (const name of names) {
    const bytes = await readFile(`src/assets/images/racker/store/${name}`);
    const metadata = await sharp(bytes).metadata();
    assert.equal(
      createHash('sha256').update(bytes).digest('hex'),
      fixture[name].sha256,
      name,
    );
    assert.equal(metadata.width, fixture[name].width, name);
    assert.equal(metadata.height, fixture[name].height, name);
  }
});
test('reviewed versioned social images and truthful public content are preserved', async () => {
  const approved = JSON.parse(
    await readFile('tests/fixtures/approved-social-v1.1.1.json', 'utf8'),
  );
  for (const [name, hash] of Object.entries(approved))
    assert.equal(
      createHash('sha256')
        .update(await readFile(`public/branding/v1.1.1/${name}`))
        .digest('hex'),
      hash,
      name,
    );
  const generator = await readFile('scripts/generate-brand-assets.mjs', 'utf8');
  assert.doesNotMatch(generator, /og-image\.png|og-tr\.png|og-en\.png|ogCard/);
  for (const path of (await files('dist')).filter((path) =>
    path.endsWith('.html'),
  )) {
    const html = await readFile(path, 'utf8');
    assert.doesNotMatch(html, /nutrition|beslenme/i, path);
    assert.doesNotMatch(html, /\uFFFD|Ã[¼¶§]|Ä[±Ÿ]|ÅŸ|â€[™œž]/u, path);
    assert.doesNotMatch(html, /play-lh\.googleusercontent/, path);
  }
});

test('KüpÇöz approved asset bytes, 17-screen order and current localized routes are exact', async () => {
  const fixture = JSON.parse(
    await readFile('tests/fixtures/approved-kupcoz.json', 'utf8'),
  );
  assert.equal(fixture.galleryOrder.length, 17);
  const { default: sharp } = await import('sharp');
  for (const [path, record] of Object.entries(fixture.files)) {
    const bytes = await readFile(path);
    assert.equal(
      createHash('sha256').update(bytes).digest('hex'),
      record.sha256,
      path,
    );
    const meta = await sharp(bytes).metadata();
    assert.equal(meta.width, record.width);
    assert.equal(meta.height, record.height);
  }
  for (const [old, target] of [
    ['work/rubikrl', '/work/kupcoz/'],
    ['en/work/rubikrl', '/en/work/kupcoz/'],
    ['tr/work/rubikrl', '/work/kupcoz/'],
  ]) {
    const html = await readFile(`dist/${old}/index.html`, 'utf8');
    assert.match(html, /name="robots" content="noindex"/);
    assert.ok(html.includes(target));
    assert.ok(
      html.includes('location.search') && html.includes('location.hash'),
    );
  }
  const sitemap = await readFile('dist/sitemap-0.xml', 'utf8');
  assert.equal(sitemap.includes('/rubikrl/'), false);
  assert.ok(sitemap.includes('/resume/'));
  assert.ok(sitemap.includes('/work/kupcoz/'));
  const product = await readFile('dist/work/kupcoz/index.html', 'utf8');
  assert.match(
    product,
    /<img[^>]*kupcoz-cover-tr[^>]*loading="eager"[^>]*fetchpriority="high"/,
  );
});

test('career previews are approved metadata-free bitmaps; original certificate is not published', async () => {
  const fixture = JSON.parse(
    await readFile('tests/fixtures/approved-documents-v1.2.0.json', 'utf8'),
  );
  const { default: sharp } = await import('sharp');
  for (const [path, hash] of Object.entries(fixture)) {
    const bytes = await readFile(path);
    assert.equal(createHash('sha256').update(bytes).digest('hex'), hash);
    const m = await sharp(bytes).metadata();
    assert.equal(m.exif, undefined);
    assert.equal(m.xmp, undefined);
  }
  assert.deepEqual((await readdir('src/assets/certificates')).sort(), [
    'odoo.webp',
  ]);
  const html = await readFile('dist/about/index.html', 'utf8');
  assert.ok(html.includes('UR-GE Yazılım'));
  assert.ok(html.includes('Eğitim devam ediyor'));
  assert.equal(html.includes('Henüz sertifika almadım'), false);
  assert.ok(html.includes('2027'));
  assert.equal(html.includes('verificationUrl'), false);
  for (const prefix of ['', 'en/']) {
    const resume = await readFile(`dist/${prefix}resume/index.html`, 'utf8');
    assert.equal(
      (resume.match(/<a\b[^>]*\sdownload(?:\s|>)/g) || []).length,
      1,
    );
    const home = await readFile(`dist/${prefix}index.html`, 'utf8');
    assert.equal(home.includes(' download'), false);
  }
});

test('v1.2 social composition bytes and metadata use approved versioned PNGs', async () => {
  const fixture = JSON.parse(
    await readFile('tests/fixtures/approved-social-v1.2.0.json', 'utf8'),
  );
  for (const [name, hash] of Object.entries(fixture)) {
    const bytes = await readFile(`public/branding/v1.2.0/${name}`);
    assert.equal(createHash('sha256').update(bytes).digest('hex'), hash);
    assert.equal(bytes.readUInt32BE(16), 1200);
    assert.equal(bytes.readUInt32BE(20), 630);
  }
  for (const [prefix, locale] of [
    ['', 'tr'],
    ['en/', 'en'],
  ]) {
    const html = await readFile(`dist/${prefix}index.html`, 'utf8');
    assert.ok(
      html.includes(
        `https://ilhanbuilds.github.io/branding/v1.2.0/og-${locale}.png`,
      ),
    );
  }
});
