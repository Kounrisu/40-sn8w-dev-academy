import { Scenario } from './trace';

export async function runBrowserExample(scenario: Scenario, delay: number): Promise<string[]> {
  const output = ['start'];
  const done = new Promise<void>((resolve) => {
    setTimeout(() => {
      output.push('timer');
      resolve();
    }, delay);
  });

  if (scenario === 'await') {
    async function work() {
      output.push('before await');
      await Promise.resolve();
      output.push('after await');
    }
    void work();
  } else {
    void Promise.resolve().then(() => {
      output.push('promise');
      queueMicrotask(() => output.push('nested'));
    });
    queueMicrotask(() => output.push('queued'));
  }
  output.push('end');
  await done;
  return output;
}
