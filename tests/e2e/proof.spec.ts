import { expect, test, type Page } from '@playwright/test';
import { noConsoleErrors, reducedMotion } from './helpers';
import { PROJECTS } from '../../src/scripts/proof/projects';

const SECTION = '[id="06-proof"]';
const CHIP_LABELS = ['The problem', 'What we built', 'Key features', "Who it's for"];
const KEYS = PROJECTS.map((p) => p.key);
const CLAIMS = PROJECTS.reduce((n, p) => n + p.facts.length, 0);
const VIDEO_KEYS = PROJECTS.filter((p) => p.video).map((p) => p.key);

interface SparkState {
  speed: number;
  rails: Array<{ spans: Array<{ a: number; b: number }> }>;
}

/** Wait for fonts and every image the section renders (the phone-only crop stays lazy behind display: none). */
async function assetsReady(page: Page): Promise<void> {
  await page.evaluate(async () => {
    await document.fonts.ready;
    const images = Array.from(document.querySelectorAll<HTMLImageElement>('[id="06-proof"] img'));
    for (const img of images) {
      if (img.complete) continue;
      img.loading = 'eager';
      const src = img.src;
      img.src = src;
    }
    await Promise.race([
      Promise.all(
        images.map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise<void>((resolve) => {
                img.addEventListener('load', () => resolve(), { once: true });
                img.addEventListener('error', () => resolve(), { once: true });
              }),
        ),
      ),
      new Promise<void>((resolve) => setTimeout(resolve, 10_000)),
    ]);
  });
}

/** Scroll the section into view and wait for its island to mount. */
async function mountSection(page: Page): Promise<void> {
  await page.locator(SECTION).scrollIntoViewIfNeeded();
  await page.waitForFunction(() => {
    const root = document.querySelector('[data-island="proof"]');
    return (
      root?.getAttribute('data-proof-mounted') === 'true' &&
      Boolean((window as unknown as { __proofSpark?: unknown }).__proofSpark)
    );
  });
}

/** Split a computed colour into sRGB channels (handles rgb() and color(srgb …)). */
function channels(value: string): number[] {
  const nums = (value.match(/[\d.]+/g) ?? []).map(Number).slice(0, 3);
  return value.startsWith('color(') ? nums.map((n) => Math.round(n * 255)) : nums.map(Math.round);
}

test.describe('@proof', () => {
  test('@proof every row, spark on card 2 lit', async ({ page }) => {
    const consoleErrors = noConsoleErrors(page);

    await page.goto('/', { waitUntil: 'networkidle' });
    await page.addStyleTag({ content: '.skip { display: none !important; }' });
    await mountSection(page);
    await assetsReady(page);

    const section = page.locator(SECTION);
    await expect(section).toHaveCount(1);

    const rows = section.locator('article.pr3-a');
    await expect(rows).toHaveCount(KEYS.length);
    expect(await rows.evaluateAll((elements) => elements.map((el) => el.getAttribute('data-key')))).toEqual([
      'hf',
      'mr',
      'sur9e',
    ]);

    for (let row = 0; row < KEYS.length; row += 1) {
      const facts = rows.nth(row).locator('.pf-fact');
      await expect(facts).toHaveCount(4);
      expect(await facts.locator('dt .pf-l').allTextContents()).toEqual(CHIP_LABELS);
    }

    const claims = section.locator('.pf-fact dd');
    await expect(claims).toHaveCount(CLAIMS);
    const allClaimsVisible = await claims.evaluateAll((elements) =>
      elements.every(
        (el) =>
          (el as HTMLElement).checkVisibility({ checkVisibilityCSS: true, checkOpacity: true }) &&
          (el.textContent ?? '').trim().length > 0,
      ),
    );
    expect(allClaimsVisible).toBe(true);

    // No disclosures in the copy; the video player's own menu parts are the one exception.
    await expect(
      section.locator(
        '[hidden]:not(video-player *), [aria-expanded]:not(video-player *), details, [title]:not(video-player *)',
      ),
    ).toHaveCount(0);

    const lit = await page.evaluate(() => {
      const controller = (window as unknown as { __proofSpark: { seek(t: number | null): void; state(): SparkState } })
        .__proofSpark;
      const state = controller.state();
      const span = state.rails[0].spans[1];
      controller.seek((span.a + span.b) / 2 / state.speed);

      const article = document.querySelectorAll<HTMLElement>('[id="06-proof"] article.pr3-a')[0];
      const facts = Array.from(article.querySelectorAll<HTMLElement>('.pf-fact'));
      const litIndex = facts.findIndex((fact) => fact.classList.contains('is-spark'));
      const litFact = facts[litIndex];
      const chip = litFact.querySelector('dt') as HTMLElement;
      const unlitChip = facts.find((_, index) => index !== litIndex)?.querySelector('dt') as HTMLElement;
      const hl = Number.parseFloat(getComputedStyle(litFact).getPropertyValue('--pf-hl'));
      return {
        litIndex,
        hl,
        litCount: facts.filter((fact) => fact.classList.contains('is-spark')).length,
        border: getComputedStyle(chip).borderTopColor,
        unlitBorder: getComputedStyle(unlitChip).borderTopColor,
        span,
      };
    });

    expect(lit.litIndex).toBe(1);
    expect(lit.hl).toBeGreaterThan(0.5);
    expect(lit.litCount).toBe(1);
    expect(lit.border).not.toBe(lit.unlitBorder);
    const [r, g, b] = channels(lit.border);
    expect(r).toBeGreaterThanOrEqual(200);
    expect(g).toBeLessThanOrEqual(170);
    expect(b).toBeLessThanOrEqual(120);

    await expect(section).toHaveScreenshot('proof.png');

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      viewport: window.innerWidth,
    }));
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.viewport + 1);

    consoleErrors.assertNone();
  });

  test('@proof reduced motion: still rail, no spark, no highlight', async ({ page }) => {
    const consoleErrors = noConsoleErrors(page);
    await reducedMotion(page);

    await page.goto('/', { waitUntil: 'networkidle' });
    await page.addStyleTag({ content: '.skip { display: none !important; }' });
    await mountSection(page);
    await assetsReady(page);

    const section = page.locator(SECTION);

    const sparkDisplay = await section.locator('.pf-spark').first().evaluate((el) => getComputedStyle(el).display);
    expect(sparkDisplay).toBe('none');

    const rows = section.locator('article.pr3-a');
    await expect(rows).toHaveCount(KEYS.length);
    await expect(section.locator('.pf-fact')).toHaveCount(CLAIMS);

    const claims = section.locator('.pf-fact dd');
    await expect(claims).toHaveCount(CLAIMS);
    const allClaimsVisible = await claims.evaluateAll((elements) =>
      elements.every((el) => (el as HTMLElement).checkVisibility({ checkVisibilityCSS: true, checkOpacity: true })),
    );
    expect(allClaimsVisible).toBe(true);

    await expect(section.locator('.is-spark')).toHaveCount(0);
    await expect(section.locator('.pf-fact[style*="--pf-hl"]')).toHaveCount(0);

    await expect(section).toHaveScreenshot('proof-reduced.png');

    consoleErrors.assertNone();
  });

  test('@proof the first Video.js import drops native controls on every player at once', async ({ page }) => {
    // A short viewport shrinks the one-viewport fetch-ahead margin, so the second player's own island stays unarmed.
    await page.setViewportSize({ width: page.viewportSize()!.width, height: 300 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page
      .locator(`${SECTION} article[data-key="${VIDEO_KEYS[0]}"] video`)
      .evaluate((el) => el.scrollIntoView({ block: 'start' }));
    await page.waitForFunction(() => customElements.get('video-player') !== undefined);
    const gap = await page.evaluate(() => {
      const v = document.querySelectorAll<HTMLElement>('[id="06-proof"] video');
      return v[v.length - 1].getBoundingClientRect().top - innerHeight;
    });
    expect(gap).toBeGreaterThan(300);
    const controls = await page
      .locator(`${SECTION} video`)
      .evaluateAll((els) => els.map((el) => el.hasAttribute('controls')));
    expect(controls).toEqual(VIDEO_KEYS.map(() => false));
  });

  test('@proof a music-only video is described in text, linked to the player', async ({ page }) => {
    await page.goto('/', { waitUntil: 'load' });
    // Pinned to the Mock Review row, so dropping its description from the data fails here instead of skipping.
    const video = page.locator(`${SECTION} article[data-key="mr"] video`);
    const id = await video.getAttribute('aria-describedby');
    expect(id).toBeTruthy();
    await expect(page.locator(`[id="${id}"]`)).toContainText('hermes plugins install mock-review');
  });

  test.describe('no JavaScript', () => {
    test.use({ javaScriptEnabled: false });

    test('every demo video keeps its native controls and nothing covers them', async ({ page }) => {
      await page.goto('/', { waitUntil: 'load' });
      expect(VIDEO_KEYS).toEqual(['hf', 'mr']);
      // Without JS the Video.js elements never upgrade, so the native controls are the only ones.
      expect(await page.evaluate(() => customElements.get('video-player') === undefined)).toBe(true);
      for (const key of VIDEO_KEYS) {
        const video = page.locator(`${SECTION} article[data-key="${key}"] video`);
        await video.scrollIntoViewIfNeeded();
        await expect(video).toHaveAttribute('controls', '');
        // The point just above the video's bottom edge, where the native play and scrub controls sit, belongs to the video.
        const covered = await video.evaluate((el) => {
          const r = el.getBoundingClientRect();
          const hit = document.elementFromPoint(r.left + 24, r.bottom - 20);
          return hit === el ? 'video' : (hit?.tagName ?? 'none');
        });
        expect(covered, key).toBe('video');
      }
    });

    test('a video without speech ships no captions track', async ({ page }) => {
      await page.goto('/', { waitUntil: 'load' });
      await expect(page.locator(`${SECTION} article[data-key="hf"] video track[kind="captions"]`)).toHaveCount(1);
      await expect(page.locator(`${SECTION} article[data-key="mr"] video track`)).toHaveCount(0);
    });
  });
});
