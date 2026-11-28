import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const topic = '/learn/typescript/fundamentals';

test('reveals compiler results, resets predictions, and records lab progress', async ({ page }) => {
  await page.goto(topic + '/lab');
  const picker = page.getByRole('combobox', { name: 'Example', exact: true });
  const reveal = page.getByRole('button', { name: 'Reveal compiler result' });
  const result = page.getByRole('group', { name: 'Will this example pass?' }).getByRole('status');
  const predict = async (pass: boolean) => {
    await page
      .getByRole('radio', {
        name: pass ? 'Passes type checking' : 'Produces a compiler diagnostic',
      })
      .check();
    await reveal.click();
    await expect(result).toContainText('Correct prediction.');
  };

  await expect(picker).toHaveValue('0');
  await expect(reveal).toBeDisabled();
  await predict(true);
  await expect(result.locator('.result-type')).toHaveText('string');
  await picker.selectOption({ label: 'Reject an unknown key' });
  await expect(reveal).toBeDisabled();
  await predict(false);
  await expect(result).toContainText('Line 5 · TS2345');
  await expect(
    page.getByRole('list', { name: 'TypeScript source by line' }).locator('.current'),
  ).toContainText("'age'");

  await page.getByRole('button', { name: 'Narrowing', exact: true }).click();
  await picker.selectOption({ label: 'Check an exhaustive union' });
  await predict(true);
  await expect(result.locator('.result-type')).toHaveText('never');

  await page.getByRole('button', { name: 'Utility types', exact: true }).click();
  await expect(picker).toHaveValue('0');
  await picker.selectOption({ label: 'Reject an extra PATCH field' });
  await predict(false);
  await expect(result).toContainText('TS2353');
  await expect(page.getByText('Topics explored 3 / 3')).toBeVisible();

  const question = page.getByRole('group', { name: 'What does K extends keyof T enforce?' });
  await question.getByRole('radio', { name: 'K is a valid key of T' }).check();
  await question.getByRole('button', { name: 'Check answer' }).click();
  await expect(question.getByRole('status')).toContainText('Correct.');

  await page.getByRole('link', { name: 'Read the TypeScript guide' }).click();
  await expect(page).toHaveURL(/fundamentals\/docs$/);
  await page.getByText('Implement a typed pluck').click();
  await expect(page.getByLabel('Typed pluck solution')).toContainText('keyof T');

  await page
    .getByRole('navigation', { name: 'Breadcrumb' })
    .getByRole('link', { name: 'Dashboard' })
    .click();
  await expect(page.getByRole('heading', { name: 'Dashboard', exact: true })).toBeVisible();
  await page.reload();
  const card = page
    .getByRole('article')
    .filter({ has: page.getByRole('heading', { name: 'Fundamentals', exact: true }) });
  await expect(card).toContainText('Lab completed');
  await expect(card).toContainText('Documentation visited');
});

test('finds the TypeScript guide through search and passes mobile accessibility checks', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 760 });
  await page.goto(topic + '/lab');
  await page.getByRole('button', { name: 'Menu' }).click();
  await page.getByRole('searchbox').fill('narrowing exhaustiveness');
  await page
    .getByRole('region', { name: 'Documentation results' })
    .getByRole('link', { name: 'TypeScript Fundamentals Narrowing and exhaustiveness' })
    .click();
  await expect(page).toHaveURL(/fundamentals\/docs#narrowing$/);
  await expect(page.getByRole('heading', { name: 'Narrowing and exhaustiveness' })).toBeFocused();

  for (const theme of ['light', 'dark']) {
    await page.getByLabel('Theme').selectOption(theme);
    for (const route of ['/lab', '/docs']) {
      await page.goto(topic + route);
      if (route === '/lab') {
        await page
          .getByRole('combobox', { name: 'Example', exact: true })
          .selectOption({ label: 'Reject an unknown key' });
        await page.getByRole('radio', { name: 'Produces a compiler diagnostic' }).check();
        await page.getByRole('button', { name: 'Reveal compiler result' }).click();
        await expect(page.getByText('Line 5 · TS2345')).toBeVisible();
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
