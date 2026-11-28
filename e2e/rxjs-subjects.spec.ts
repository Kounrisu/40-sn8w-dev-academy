import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const path = '/learn/rxjs/subjects';

test('compares live marbles, manual controls, and assessment resources', async ({ page }) => {
  await page.goto(path + '/lab');
  const next = page.getByRole('button', { name: 'Next step' });
  const scenario = page.getByRole('combobox', { name: 'Scenario', exact: true });
  await expect(scenario).toHaveValue('0');
  await page.getByRole('button', { name: 'Reset' }).click();
  await expect(page.locator('.step-note')).toContainText('Step 0 of 8');
  const row = (name: string, id: string) =>
    page
      .getByRole('region', { name, exact: true })
      .getByRole('list', { name: `Notifications for subscriber ${id}` });
  await page.getByLabel('BehaviorSubject seed').selectOption('10');
  await next.press('Enter');
  await expect(row('BehaviorSubject', 'A')).toContainText('10');
  for (let step = 2; step <= 8; step++) {
    await next.press('Enter');
    await expect(page.locator('.step-note')).toContainText(`Step ${step} of 8`);
  }
  await expect(row('ReplaySubject', 'C').locator('.marble')).toHaveText(['3', '4', 'Complete']);
  await expect(row('AsyncSubject', 'C').locator('.marble')).toHaveText(['4', 'Complete']);
  await expect(row('Subject', 'C').locator('.marble')).toHaveText(['Complete']);
  await page.getByRole('button', { name: 'Previous step' }).click();
  await expect(row('AsyncSubject', 'C')).toHaveCount(0);
  await scenario.selectOption('-1');
  await expect(page.locator('.step-note')).toContainText('Step 0 of 0');
  await page.getByRole('button', { name: 'Subscribe', exact: true }).click();
  await page.getByLabel('Value', { exact: true }).fill('25');
  await page.getByRole('button', { name: 'Emit value' }).click();
  await expect(row('Subject', 'A').locator('.marble')).toHaveText(['25']);
  await page.getByRole('button', { name: 'Unsubscribe', exact: true }).click();
  await page.getByRole('button', { name: 'Send error', exact: true }).click();
  await page.getByRole('combobox', { name: 'Subscriber', exact: true }).selectOption('B');
  await page.getByRole('button', { name: 'Subscribe', exact: true }).click();
  await expect(row('ReplaySubject', 'B').locator('.marble')).toHaveText(['25', 'Error']);
  await expect(row('Subject', 'A').locator('.marble')).toHaveText(['25']);
  await page.getByRole('button', { name: 'Run two cold subscriptions' }).click();
  await expect(page.getByText('Subscriber B received run 2')).toBeVisible();

  const question = page.getByRole('group', {
    name: 'How often does the factory passed to defer run with two independent subscribers?',
  });
  await question.getByRole('radio', { name: 'Twice' }).check();
  await question.getByRole('button', { name: 'Check answer' }).click();
  await expect(question.getByRole('status')).toContainText('Correct.');
  await page.getByRole('link', { name: 'Documentation', exact: true }).click();
  await page.getByRole('link', { name: 'Coding-game drills' }).click();
  await expect(page).toHaveURL(/docs#drills$/);
  await page.getByRole('link', { name: 'Angular migration notes' }).click();
  await expect(page.getByRole('heading', { name: 'Angular 15 → 22 migration' })).toBeVisible();
  await expect(page.getByText('this.cdr.markForCheck()', { exact: false })).toBeVisible();
  await page.getByRole('link', { name: 'TypeScript generics', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'Constraints, keyof and indexed access' }),
  ).toBeVisible();
});

test('new pages pass mobile accessibility checks in both themes', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 760 });
  await page.goto(path + '/lab');
  for (const theme of ['dark', 'light']) {
    await page.getByLabel('Theme').selectOption(theme);
    for (const route of [
      path + '/lab',
      path + '/docs',
      '/reference/angular-migration',
      '/reference/typescript-generics',
    ]) {
      await page.goto(route);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      if (route.endsWith('/lab')) {
        await page.getByRole('button', { name: 'Next step' }).click();
        await expect(
          page
            .getByRole('region', { name: 'BehaviorSubject', exact: true })
            .getByRole('list', { name: 'Notifications for subscriber A' }),
        ).toBeVisible();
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
