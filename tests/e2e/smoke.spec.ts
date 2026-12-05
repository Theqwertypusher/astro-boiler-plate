import { expect, test } from '@playwright/test';

const TURNSTILE_STUB = `
  document.querySelectorAll('.cf-turnstile').forEach((widget) => {
    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = 'cf-turnstile-response';
    input.value = 'XXXX.DUMMY.TOKEN.XXXX';
    widget.append(input);
  });
`;

test.beforeEach(async ({ page }) => {
  await page.route('https://challenges.cloudflare.com/turnstile/**', (route) =>
    route.fulfill({ contentType: 'text/javascript', body: TURNSTILE_STUB }),
  );
});

test('home page renders every section with real content', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await Promise.all(
    ['services', 'reviews', 'faq', 'contact'].map((id) => expect(page.locator(`#${id}`)).toBeAttached()),
  );
  await expect(page).toHaveTitle(/.{10,}/);
});

test('primary CTA points to a real target', async ({ page }) => {
  await page.goto('/');
  const cta = page.locator('#top').getByRole('link').first();
  const href = await cta.getAttribute('href');
  expect(href).toBeTruthy();
  if (href?.startsWith('#')) {
    await expect(page.locator(href)).toBeAttached();
  }
});

test('lead form shows field errors for invalid input', async ({ page }) => {
  await page.goto('/#contact');
  const form = page.locator('#contact form');
  await form.getByLabel('Name').fill('J');
  await form.getByLabel('Email').fill('not-an-email');
  await form.getByLabel('How can we help?').fill('short');
  await form.getByRole('button', { name: 'Send message' }).click();
  await expect(form.getByText('Please enter a valid email address')).toBeVisible();
});

test('component gallery renders and is captured for review', async ({ page }, testInfo) => {
  await page.goto('/gallery');
  await expect(page.getByRole('heading', { name: 'Component Gallery' })).toBeVisible();
  const screenshot = await page.screenshot({ fullPage: true });
  await testInfo.attach(`gallery-${testInfo.project.name}`, { body: screenshot, contentType: 'image/png' });
});
