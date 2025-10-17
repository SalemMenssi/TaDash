import { setupWorker } from 'msw/browser';
import { handlers } from './handlers.js';

export const worker = setupWorker(...handlers);

export async function startMsw() {
  if (import.meta.env.MODE === 'development') {
    try {
      await worker.start({ onUnhandledRequest: 'bypass' });
    } catch (e) {
      // no-op
    }
  }
}
