import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const topic = '/learn/angular/change-detection';

test('compares sibling view refreshes and demonstrates three OnPush notifications', async ({
  page,
}) => {
  await page.goto(topic + '/lab');
  const eager = page.getByRole('region', { name: 'Eager child view' });
  const onPush = page.getByRole('region', { name: 'OnPush child view' });
  const check = page.getByRole('region', { name: 'Check history' }).getByRole('status');
  const button = (name: string) => page.getByRole('button', { name, exact: true });

  await button('Mutate shared input').click();
  await expect(check).toContainText('Mutate the shared input');
  await expect(check).toContainText('Eager: Checked');
  await expect(check).toContainText('OnPush: Skipped');
  await expect(eager.locator('dd').nth(0)).toHaveText('1');
  await expect(onPush.locator('dd').nth(0)).toHaveText('0');

  await button('Trigger OnPush child event').click();
  await expect(onPush.locator('dd').nth(0)).toHaveText('1');
  await expect(onPush.locator('dd').nth(4)).toHaveText('1');
  await expect(check).toContainText('OnPush child event');
  await expect(check).toContainText('OnPush: Checked');

  await button('Replace input object').click();
  await expect(check).toContainText('Replace the input object');
  await expect(check).toContainText('Eager: Checked');
  await expect(check).toContainText('OnPush: Checked');
  await expect(eager.locator('dd').nth(0)).toHaveText('2');
  await expect(onPush.locator('dd').nth(0)).toHaveText('2');

  for (const [name, field] of [
    ['Update OnPush signal', 1],
    ['Emit to OnPush AsyncPipe', 2],
    ['Write and mark OnPush', 3],
  ] as const) {
    await button(name).click();
    await expect(check).toContainText(name);
    await expect(check).toContainText('OnPush: Checked');
    await expect(onPush.locator('dd').nth(field)).toHaveText('1');
    await expect(eager.locator('dd').nth(field)).toHaveText('0');
  }

  await button('Reset lab').click();
  await expect(check).toContainText('Run an action to record a check.');
  await expect(onPush.locator('dd')).toHaveText(['0', '0', '0', '0', '0']);
  const question = page.getByRole('group', {
    name: 'A callback updates a signal read by an OnPush template. What notifies Angular?',
  });
  await question.getByRole('radio', { name: 'The signal write' }).check();
  await question.getByRole('button', { name: 'Check answer' }).click();
  await expect(question.getByRole('status')).toContainText('Correct.');
});

test('finds the module through search and checks accessibility in both themes', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 760 });
  await page.goto(topic + '/lab');
  await page.getByRole('button', { name: 'Menu' }).click();
  await page.getByRole('searchbox').fill('asyncpipe markforcheck');
  const results = page.getByRole('region', { name: 'Documentation results' });
  await results
    .getByRole('link', {
      name: 'Angular Change Detection and OnPush Signals, AsyncPipe, and markForCheck',
    })
    .click();
  await expect(page).toHaveURL(/change-detection\/docs#notifications$/);
  await expect(
    page.getByRole('heading', { name: 'Signals, AsyncPipe, and markForCheck' }),
  ).toBeFocused();
  await page.getByText('Fix a zoneless socket callback').click();
  await expect(
    page.getByText('Both supply Angular a notification.', { exact: false }),
  ).toBeVisible();

  for (const theme of ['light', 'dark']) {
    await page.getByLabel('Theme').selectOption(theme);
    for (const route of ['/lab', '/docs']) {
      await page.goto(topic + route);
      if (route === '/lab') {
        await page.getByRole('button', { name: 'Mutate shared input' }).click();
        await expect(page.getByText('OnPush: Skipped')).toBeVisible();
      }
      const axe = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      expect(axe.violations).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        375,
      );
    }
  }
});
