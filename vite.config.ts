import { defineConfig } from 'vitest/config'
import { playwright } from '@vitest/browser-playwright'

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: 'node',
          exclude: [
            '**/node_modules/**',
            '**/.git/**',
            '**/*.browser.{test,spec}.?(c|m)[jt]s?(x)'
          ],
        }
      },
      {
        test: {
          name: 'browser',
          include: ['**/*.browser.{test,spec}.?(c|m)[jt]s?(x)'],
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: [{ browser: 'chromium' }],
          }
        }
      }
    ]
  }
});
