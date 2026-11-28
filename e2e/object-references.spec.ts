import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const path = '/learn/javascript/object-references';

test('compares identities, revisits snapshots, and stores progress', async ({ page }) => {
  await page.goto('/');
  await page
    .getByRole('navigation', { name: 'Learning navigation' })
    .getByRole('link', { name: 'Object References and Immutability', exact: true })
    .click();
  await expect(page).toHaveURL(path + '/lab');
  const graph = page.getByRole('region', { name: 'Object graph' });
  const output = page.getByRole('region', { name: 'Console output' });
  const next = page.getByRole('button', { name: 'Next step' });
  const status = page.locator('.step-note');
  await expect(graph).toContainText('No objects yet');

  const cases = [
    { scenario: 'shared', count: 4, objects: 3, output: ['true', 'true', 'true', '4', '4'] },
    { scenario: 'shallow', count: 5, objects: 4, output: ['false', 'true', 'true', '4', '4'] },
    { scenario: 'deep', count: 4, objects: 6, output: ['false', 'false', 'false', '1', '4'] },
    { scenario: 'immutable', count: 3, objects: 5, output: ['false', 'false', 'true', '1', '4'] },
  ];
  await page.getByLabel('New level').selectOption('4');
  for (const { scenario, count, objects, output: values } of cases) {
    await page.getByLabel('Scenario').selectOption(scenario);
    await expect(status).toContainText(`Step 1 of ${count}`);
    for (let step = 2; step <= count; step++) {
      await next.press('Enter');
      await expect(status).toContainText(`Step ${step} of ${count}`);
    }
    await expect(output.locator('dd')).toHaveText(values);
    await expect(graph.getByRole('heading', { level: 5 })).toHaveCount(objects);
    await expect(next).toBeDisabled();
  }
  await page.getByRole('button', { name: 'Previous step' }).click();
  await expect(output).toContainText('Comparison results appear');
  await page.getByRole('button', { name: 'Reset' }).click();
  await expect(graph).toContainText('No objects yet');
  await page.getByLabel('Playback speed').selectOption('2');
  await page.getByRole('button', { name: 'Play', exact: true }).click();
  await expect(status).toContainText('Step 2 of 3');
  await page.getByRole('button', { name: 'Pause', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeVisible();

  const expectedAnswers = ['4', 'Only the nested details match', 'A Date', 'Profile and details'];
  for (const answer of expectedAnswers) {
    const choice = page.getByRole('radio', { name: answer, exact: true });
    const question = choice.locator('xpath=ancestor::fieldset');
    await choice.check();
    await question.getByRole('button', { name: 'Check answer' }).click();
    await expect(question.getByRole('status')).toContainText('Correct.');
  }
  await page.getByRole('link', { name: 'Documentation', exact: true }).click();
  await page.getByRole('link', { name: 'Shallow and deep copies' }).click();
  await expect(page).toHaveURL(/docs#copying$/);
  await page
    .getByRole('navigation', { name: 'Breadcrumb' })
    .getByRole('link', { name: 'Dashboard' })
    .click();
  await page.reload();
  const card = page
    .getByRole('article')
    .filter({ has: page.getByRole('heading', { name: 'Object References and Immutability' }) });
  await expect(card).toContainText('Lab completed');
  await expect(card).toContainText('Documentation visited');
  await expect(card).toContainText('Practice mastered');
});

test('lab and documentation pass mobile axe checks in both themes', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 760 });
  for (const theme of ['light', 'dark']) {
    await page.goto(path + '/lab');
    await page.getByLabel('Theme').selectOption(theme);
    await page.getByLabel('Scenario').selectOption('deep');
    await page.getByRole('button', { name: 'Next step' }).click();
    await page.getByRole('button', { name: 'Next step' }).click();
    await expect(page.getByRole('heading', { level: 5 })).toHaveCount(6);
    for (const isDocs of [false, true]) {
      if (isDocs) await page.getByRole('link', { name: 'Documentation', exact: true }).click();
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
