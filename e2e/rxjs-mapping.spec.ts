import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const topic = '/learn/rxjs/higher-order-mapping';

test('compares four operators, edits timings, handles errors, and links study material', async ({
  page,
}) => {
  await page.goto(topic + '/lab');
  const lane = (name: string) => page.getByRole('region', { name, exact: true });
  const next = page.getByRole('button', { name: 'Next step' });
  for (let step = 1; step <= 6; step++) {
    await next.press('Enter');
    await expect(page.locator('.step-note')).toContainText(`Step ${step} of`);
  }
  await expect(lane('switchMap')).toContainText('Cancelled');
  await expect(lane('concatMap')).toContainText('Queued');
  await expect(lane('exhaustMap')).toContainText('Ignored');
  await page.getByText('Jump to an event time').click();
  await page.getByRole('button', { name: '750 ms', exact: true }).click();
  await expect(lane('mergeMap').getByRole('list').last().getByRole('listitem')).toHaveText([
    'B at 250 ms',
    'C at 300 ms',
    'A at 500 ms',
  ]);
  await expect(next).toBeDisabled();

  const delay = page.getByRole('group', { name: 'Request C' }).getByLabel('Response delay (ms)');
  await delay.fill('200');
  await delay.press('Tab');
  await expect(page.locator('.step-note')).toContainText('Before first trigger');
  await page.getByRole('button', { name: '400 ms', exact: true }).click();
  await expect(lane('switchMap')).toContainText('C at 400 ms');

  await page.getByRole('button', { name: 'Request B fails' }).click();
  await page.getByLabel('Error handling').selectOption('outer');
  await page.getByRole('button', { name: '250 ms', exact: true }).click();
  await expect(lane('mergeMap')).toContainText('Errored');
  await expect(lane('mergeMap')).toContainText('Skipped');

  const question = page.getByRole('group', {
    name: 'Every save must run, in trigger order, with one save active at a time. Which operator fits?',
  });
  await question.getByRole('radio', { name: 'concatMap' }).check();
  await question.getByRole('button', { name: 'Check answer' }).click();
  await expect(question.getByRole('status')).toContainText('Correct.');
  await page.getByRole('link', { name: 'Documentation', exact: true }).click();
  await page.getByRole('link', { name: 'Coding-game drills' }).click();
  await expect(page).toHaveURL(/docs#drills$/);
  await page.getByText('Test unsubscription with marble syntax').click();
  await expect(page.getByLabel('switchMap marble test solution')).toContainText(
    'expectSubscriptions',
  );
});

test('new lab and documentation pass mobile axe checks in both themes', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 760 });
  await page.goto(topic + '/lab');
  for (const theme of ['dark', 'light']) {
    await page.getByLabel('Theme').selectOption(theme);
    for (const route of ['/lab', '/docs']) {
      await page.goto(topic + route);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      if (route === '/lab') {
        await page.getByRole('button', { name: 'Next step' }).click();
        await expect(page.getByRole('region', { name: 'mergeMap', exact: true })).toContainText(
          'In flight',
        );
      }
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
