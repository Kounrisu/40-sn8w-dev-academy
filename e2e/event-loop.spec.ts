import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const lab = '/learn/javascript/event-loop/lab';

test('steps through both scenarios and verifies live console output', async ({ page }) => {
  await page.goto('/');
  await page
    .getByRole('article')
    .filter({ has: page.getByRole('heading', { name: 'Event Loop', exact: true }) })
    .getByRole('link', { name: 'Start lab' })
    .click();
  await expect(page).toHaveURL(lab);
  await page.getByRole('button', { name: 'Next step' }).click();
  await expect(page.getByText('Step 2 of', { exact: false })).toBeVisible();
  await page.getByRole('button', { name: 'Previous step' }).press('Enter');
  await expect(page.getByText('Step 1 of', { exact: false })).toBeVisible();
  await page.getByLabel('Playback speed').selectOption('2');
  await page.getByRole('button', { name: 'Play', exact: true }).click();
  await expect(page.getByText('Step 2 of', { exact: false })).toBeVisible();
  await page.getByRole('button', { name: 'Pause', exact: true }).click();
  await page.getByRole('button', { name: 'Run in browser' }).click();
  await expect(
    page.getByText('start → end → promise → queued → nested → timer', { exact: true }),
  ).toBeVisible();
  await page.getByLabel('Scenario').selectOption('await');
  await page.getByLabel('Requested timer delay').selectOption('50');
  await expect(page.getByText('Step 1 of', { exact: false })).toBeVisible();

  const next = page.getByRole('button', { name: 'Next step' });
  const stepStatus = page.locator('.step-note');
  const count = Number((await stepStatus.innerText()).match(/Step 1 of (\d+)/)?.[1]);
  expect(count).toBeGreaterThan(1);
  for (let step = 2; step <= count; step++) {
    await next.click();
    await expect(stepStatus).toContainText(`Step ${step} of ${count}`);
  }
  await expect(next).toBeDisabled();
  await page.getByRole('button', { name: 'Run in browser' }).click();
  await expect(
    page.getByText('start → before await → end → after await → timer', { exact: true }),
  ).toBeVisible();

  const question = page.getByRole('group', { name: 'Which runs first after the script finishes?' });
  await question.getByRole('radio', { name: 'A zero-delay timer callback' }).check();
  await question.getByRole('button', { name: 'Check answer' }).click();
  await expect(question.getByRole('status')).toContainText('Try again.');
  await question.getByRole('radio', { name: 'A queued Promise reaction' }).check();
  await question.getByRole('button', { name: 'Check answer' }).click();
  await expect(question.getByRole('status')).toContainText('Correct.');

  await page.getByRole('link', { name: 'Documentation', exact: true }).click();
  await page.getByRole('link', { name: 'How it works' }).click();
  await expect(page).toHaveURL(/docs#mechanics$/);
  await page.getByRole('link', { name: 'Dashboard', exact: true }).first().click();
  await page.reload();
  await expect(page.getByText('Lab completed')).toBeVisible();
  await expect(page.getByText('Documentation visited')).toBeVisible();
});

test('supports mobile navigation, search, themes, and automated accessibility checks', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 760 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Menu' }).click();
  await page.getByRole('searchbox').fill('zzzz-no-topic');
  await expect(page.getByText('No matching topics.')).toBeVisible();
  await page.getByRole('searchbox').fill('timer');
  await page.getByRole('link', { name: 'Event Loop', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Menu' })).toHaveAttribute(
    'aria-expanded',
    'false',
  );
  await page.getByLabel('Theme').selectOption('dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  for (const theme of ['dark', 'light']) {
    await page.getByLabel('Theme').selectOption(theme);
    for (const route of [lab, lab.replace('/lab', '/docs'), '/']) {
      await page.goto(route);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      expect(results.violations).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        375,
      );
    }
  }
});
