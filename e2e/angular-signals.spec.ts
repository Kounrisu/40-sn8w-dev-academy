import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const topic = '/learn/angular/signals';

test('observes computed laziness, dynamic dependencies, effect cleanup and equality', async ({
  page,
}) => {
  await page.goto(topic + '/lab');
  const graph = page.getByRole('region', { name: 'Computed dependency graph' });
  const effect = page.getByRole('region', { name: 'Effect and action log' });
  const read = page.getByRole('button', { name: 'Read computed' });
  await expect(graph).toContainText('Evaluations 0');
  await read.click();
  await expect(graph).toContainText('Last evaluated result 4');
  await page.getByRole('button', { name: 'Increment right' }).click();
  await read.click();
  await expect(graph).toContainText('Evaluations 1');
  await page.getByRole('button', { name: 'Select right' }).click();
  await expect(graph).toContainText('Evaluations 1');
  await read.click();
  await expect(graph).toContainText('Last evaluated result 22');
  await expect(graph).toContainText(/left\(\)\s*Inactive/);
  await expect(graph).toContainText(/right\(\)\s*Tracked/);

  await page.getByRole('button', { name: 'Enable effect' }).click();
  await expect(effect).toContainText('Effect observed 22.');
  await page.getByRole('button', { name: 'Increment diagnostic' }).click();
  await page.getByRole('button', { name: 'Increment left' }).click();
  await page.getByRole('button', { name: 'Set selected value to itself' }).click();
  await expect(effect).toContainText('Effect runs 1');
  await page.getByRole('button', { name: 'Increment right' }).click();
  await expect(effect).toContainText('Effect observed 24.');
  await expect(effect).toContainText('Effect cleaned up its work for 22.');
  await expect(graph).toContainText('Diagnostic sampled during that evaluation 1');
  await page.getByRole('button', { name: 'Disable effect' }).click();
  await expect(effect).toContainText('Effect cleaned up its work for 24.');

  await page.getByRole('button', { name: 'Mutate and set same object' }).click();
  await expect(page.getByText('Quantity 2 · Computed total 5')).toBeVisible();
  await page.getByRole('button', { name: 'Update with a new object' }).click();
  await expect(page.getByText('Quantity 3 · Computed total 15')).toBeVisible();

  const question = page.getByRole('group', {
    name: 'Which expression increments a writable signal using its current value?',
  });
  await question.getByRole('radio', { name: 'count.update(n => n + 1)' }).check();
  await question.getByRole('button', { name: 'Check answer' }).click();
  await expect(question.getByRole('status')).toContainText('Correct.');
  await page.getByRole('link', { name: 'Documentation', exact: true }).click();
  await page.getByRole('link', { name: 'Coding-game drills' }).click();
  await expect(page).toHaveURL(/docs#drills$/);
  await page.getByText('Fix the stale total after nested mutation').click();
  await expect(page.getByLabel('Nested signal update solution')).toBeVisible();
});

test('searches full documentation and focuses matching headings from the mobile menu', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 760 });
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Menu' });
  const search = page.getByRole('searchbox');
  const results = page.getByRole('region', { name: 'Documentation results' });
  await menu.click();
  await search.fill('dynamic dependencies');
  await results
    .getByRole('link', { name: /Angular Signals Computed cache and dynamic dependencies/ })
    .click();
  await expect(page).toHaveURL(/angular\/signals\/docs#computed$/);
  await expect(
    page.getByRole('heading', { name: 'Computed cache and dynamic dependencies' }),
  ).toBeFocused();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');

  await menu.click();
  await search.fill('keyof indexed');
  await results
    .getByRole('link', { name: /TypeScript generics Constraints, keyof and indexed access/ })
    .click();
  await expect(page).toHaveURL(/typescript-generics#constraints$/);
  await expect(
    page.getByRole('heading', { name: 'Constraints, keyof and indexed access' }),
  ).toBeFocused();
});

test('signals pages and documentation search pass mobile accessibility checks', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 760 });
  await page.goto(topic + '/lab');
  for (const theme of ['light', 'dark']) {
    await page.getByLabel('Theme').selectOption(theme);
    for (const route of ['/lab', '/docs']) {
      await page.goto(topic + route);
      if (route === '/lab') {
        await page.getByRole('button', { name: 'Enable effect' }).click();
        await expect(page.getByText('Effect observed 4.')).toBeVisible();
      } else {
        await page.getByRole('button', { name: 'Menu' }).click();
        await page.getByRole('searchbox').fill('dynamic dependencies');
        await expect(page.getByRole('region', { name: 'Documentation results' })).toBeVisible();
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
