import { test, expect, type Page } from '@playwright/test';

type LocaleWindow = Window & { BugDrop?: { setLocale(locale: string): void; close(): void } };
const host = (page: Page) => page.locator('#bugdrop-host');

async function loadWidget(page: Page, params: Record<string, string> = {}) {
  await page.route('**/api/check**', route =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: '{"installed":true}',
    })
  );
  await page.route('**/test/', route =>
    route.fulfill({
      contentType: 'text/html',
      body: '<!doctype html><html lang="en"><body><button>Host control</button></body></html>',
    })
  );
  await page.goto('/test/');
  await page.evaluate(params => {
    const script = document.createElement('script');
    script.src = '/widget.js';
    Object.assign(script.dataset, {
      repo: 'mean-weasel/bugdrop-widget-test',
      locale: 'en',
      font: 'inherit',
      ...params,
    });
    document.body.append(script);
  }, params);
  await expect(host(page).locator('.bd-trigger')).toBeVisible();
}

async function changeLocale(page: Page, locale: string) {
  await page.evaluate(locale => (window as LocaleWindow).BugDrop!.setLocale(locale), locale);
}

test('switches trigger text, accessible names and the next form without replacing the widget', async ({
  page,
}) => {
  await loadWidget(page);
  const widget = host(page);
  const trigger = widget.locator('.bd-trigger');
  const identity = await trigger.elementHandle();
  await changeLocale(page, 'it-IT');
  await expect(trigger).toHaveText(/Invia feedback/);
  await expect(trigger).toHaveAccessibleName('Segnala un errore o invia feedback');
  await expect(widget).toHaveAttribute('lang', 'it');
  expect(await trigger.evaluate((element, previous) => element === previous, identity)).toBe(true);
  await trigger.click();
  await expect(widget.locator('.bd-title')).toHaveText('Condividi il tuo feedback');
  await widget.locator('[data-action="continue"]').click();
  await expect(widget.locator('.bd-title')).toHaveText('Invia feedback');
  await widget.locator('.bd-close').click();
  await changeLocale(page, 'en');
  await expect(trigger).toHaveAccessibleName('Report a bug or send feedback');
  await expect(widget).toHaveAttribute('lang', 'en');
  await trigger.click();
  await expect(widget.locator('.bd-title')).toHaveText('Send Feedback');
  await expect(page.locator('#bugdrop-host')).toHaveCount(1);
});

test('keeps a current draft and applies only the latest requested language after cancellation', async ({
  page,
}) => {
  await loadWidget(page, { welcome: 'never' });
  const widget = host(page);
  await widget.locator('.bd-trigger').click();
  await widget.locator('#title').fill('Keep this draft');
  await widget.locator('#description').fill('Keep this description');
  await changeLocale(page, 'pl');
  await changeLocale(page, 'it');
  await expect(widget.locator('#title')).toHaveValue('Keep this draft');
  await expect(widget.locator('#description')).toHaveValue('Keep this description');
  await expect(widget.locator('.bd-title')).toHaveText('Send Feedback');
  await expect(widget).toHaveAttribute('lang', 'en');
  await widget.locator('[data-action="cancel"]').click();
  await expect(widget.locator('.bd-trigger')).toHaveAccessibleName(
    'Segnala un errore o invia feedback'
  );
  await expect(widget).toHaveAttribute('lang', 'it');
  await widget.locator('.bd-trigger').click();
  await expect(widget.locator('.bd-title')).toHaveText('Invia feedback');
});

test('preserves a custom trigger label and updates dismissal and restore names', async ({
  page,
}) => {
  await loadWidget(page, { label: 'Custom feedback', buttonDismissible: 'true' });
  const widget = host(page);
  await changeLocale(page, 'it');
  await expect(widget.locator('.bd-trigger-label')).toHaveText('Custom feedback');
  await expect(widget.locator('.bd-trigger-close')).toHaveAccessibleName(
    'Nascondi il pulsante di feedback'
  );
  await widget.locator('.bd-trigger').hover();
  await widget.locator('.bd-trigger-close').click();
  await expect(widget.locator('.bd-pull-tab')).toBeVisible();
  await changeLocale(page, 'en');
  await expect(widget.locator('.bd-pull-tab')).toHaveAccessibleName('Show feedback button');
});

test('applies a queued language after the API closes the form', async ({ page }) => {
  await loadWidget(page, { welcome: 'never' });
  const widget = host(page);
  await widget.locator('.bd-trigger').click();
  await changeLocale(page, 'it');
  await page.evaluate(() => (window as LocaleWindow).BugDrop!.close());
  await expect(widget.locator('.bd-modal')).toHaveCount(0);
  await expect(widget.locator('.bd-trigger')).toHaveAccessibleName(
    'Segnala un errore o invia feedback'
  );
});

test('falls back to English for unsupported locales', async ({ page }) => {
  await loadWidget(page);
  await changeLocale(page, 'it');
  await changeLocale(page, 'xx');
  await expect(host(page).locator('.bd-trigger')).toHaveAccessibleName(
    'Report a bug or send feedback'
  );
  await expect(host(page)).toHaveAttribute('lang', 'en');
});

test('applies a queued locale after an installation error is dismissed', async ({ page }) => {
  await loadWidget(page);
  await page.route('**/api/check**', route =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: '{"installed":false}',
    })
  );
  const widget = host(page);
  await widget.locator('.bd-trigger').click();
  await expect(widget.locator('.bd-title')).toHaveText('Install Required');
  await changeLocale(page, 'it');
  await expect(widget.locator('.bd-title')).toHaveText('Install Required');
  await widget.locator('[data-action="cancel"]').click();
  await expect(widget.locator('.bd-trigger')).toHaveAccessibleName(
    'Segnala un errore o invia feedback'
  );
  await widget.locator('.bd-trigger').click();
  await expect(widget.locator('.bd-title')).toHaveText('Installazione necessaria');
});

test('keeps a pending submission in its original language and applies the queued locale after success', async ({
  page,
}) => {
  await loadWidget(page, { welcome: 'never' });
  let finishSubmission!: () => void;
  const pending = new Promise<void>(resolve => {
    finishSubmission = resolve;
  });
  await page.route('**/api/feedback', async route => {
    await pending;
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        success: true,
        issueNumber: 1,
        issueUrl: 'https://github.com/owner/repo/issues/1',
        isPublic: false,
      }),
    });
  });
  const widget = host(page);
  await widget.locator('.bd-trigger').click();
  await widget.locator('#title').fill('Synthetic success');
  await widget.locator('#include-screenshot').uncheck();
  await widget.locator('#submit-btn').click();
  await expect(widget.locator('.bd-title')).toHaveText('Submitting...');
  await changeLocale(page, 'it');
  await expect(widget).toHaveAttribute('lang', 'en');
  finishSubmission();
  await expect(widget.locator('.bd-title')).toHaveText('Feedback Submitted!');
  await widget.locator('[data-action="done"]').click();
  await expect(widget.locator('.bd-trigger')).toHaveAccessibleName(
    'Segnala un errore o invia feedback'
  );
  await expect(widget).toHaveAttribute('lang', 'it');
});

test('keeps the configured formality when the language changes at runtime', async ({ page }) => {
  await loadWidget(page, { locale: 'de', formality: 'informal' });
  const widget = host(page);
  await changeLocale(page, 'it');
  await changeLocale(page, 'de');
  await widget.locator('.bd-trigger').click();
  await expect(widget.locator('.bd-title')).toHaveText('Teile dein Feedback');
});
