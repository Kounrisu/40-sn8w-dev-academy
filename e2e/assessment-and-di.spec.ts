import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const lab = '/learn/angular/dependency-injection-lifecycle/lab';

test('resolves root and local providers and logs real lifecycle hooks', async ({ page }) => {
  await page.goto(lab);
  const root = page.getByRole('region', { name: 'Root injector' });
  const local = page.getByRole('region', { name: 'Local injector' });
  const hooks = page.getByRole('region', { name: 'Lifecycle hook log' });
  await expect(root).toContainText('Root service');
  await expect(root).toContainText('Optional token resolved to null');
  await expect(local).toContainText('Local service');
  await expect(local).toContainText('Local factory result');
  await expect(local).toContainText('logger, metrics');
  await page.getByRole('button', { name: 'Mount probes' }).click();
  await expect(hooks.getByRole('listitem')).toHaveCount(12);
  const rootHooks = hooks.getByRole('listitem').filter({ hasText: 'Root' });
  await expect(rootHooks).toHaveText([
    /constructor/,
    /ngOnChanges/,
    /ngOnInit/,
    /ngAfterContentInit/,
    /ngAfterViewInit/,
    /afterNextRender/,
  ]);
  await page.getByRole('button', { name: 'Change input' }).click();
  await expect(hooks.getByRole('listitem').filter({ hasText: 'ngOnChanges (0 → 1)' })).toHaveCount(
    2,
  );
  await page.getByRole('button', { name: 'Destroy probes' }).click();
  await expect(hooks.getByRole('listitem').filter({ hasText: 'ngOnDestroy' })).toHaveCount(2);
  await page.getByRole('link', { name: 'Documentation', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Tokens and provider recipes' })).toBeVisible();
  await page.getByRole('link', { name: 'Open mock assessment' }).click();
  await expect(page).toHaveURL(/\/assessment$/);
});

test('resumes an attempt, scores answers, and links revision material', async ({ page }) => {
  await page.goto('/assessment');
  await page.getByRole('combobox', { name: 'Questions', exact: true }).selectOption('12');
  await page.getByRole('button', { name: 'Begin timed attempt' }).click();
  await expect(page.getByRole('group', { name: 'Question 1 of 12' })).toBeVisible();
  await page.getByRole('radio', { name: '1, 3, 2', exact: true }).check();
  await page.getByRole('button', { name: 'Next question' }).click();
  await expect(page.getByRole('group', { name: 'Question 2 of 12' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('group', { name: 'Question 2 of 12' })).toBeVisible();
  await expect(page.getByText('Answered 1 / 12')).toBeVisible();
  await page.getByRole('button', { name: 'Question 9, unanswered' }).click();
  await page.getByRole('checkbox', { name: 'Promise reaction', exact: true }).check();
  await page.getByRole('checkbox', { name: 'queueMicrotask callback', exact: true }).check();
  await expect(page.getByText('Answered 2 / 12')).toBeVisible();
  await page.getByRole('button', { name: 'Submit assessment' }).click();
  await expect(page.getByRole('heading', { name: 'Results' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Confirm submission' }).click();
  await expect(page.getByText('2 / 12 correct')).toBeVisible();
  await page.getByText('1. What is logged? · Correct', { exact: true }).click();
  await expect(
    page.getByText('The Promise handler waits for the current synchronous task.'),
  ).toBeVisible();
  await page.getByRole('link', { name: 'Review Object References and Immutability' }).click();
  await expect(page).toHaveURL(/object-references\/docs$/);
});

test('automatically submits on expiry and passes mobile accessibility checks', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 760 });
  await page.clock.install();
  await page.goto('/assessment');
  await page.getByLabel('Theme').selectOption('dark');
  await page.getByRole('combobox', { name: 'Time limit', exact: true }).selectOption('40');
  await page.getByRole('button', { name: 'Begin timed attempt' }).click();
  await expect(page.getByRole('group', { name: 'Question 1 of 39' })).toBeVisible();
  await page.clock.fastForward(40 * 60_000 + 1000);
  await expect(page.getByText('0 / 39 correct')).toBeVisible();
  for (const route of ['/assessment', lab, lab.replace('/lab', '/docs')]) {
    await page.goto(route);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const axe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(axe.violations).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      375,
    );
  }
});
