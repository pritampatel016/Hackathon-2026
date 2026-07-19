import { render, screen } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  window.sessionStorage.clear();
  global.fetch = jest.fn((url) => {
    const path = new URL(url).pathname;
    const data = path.endsWith('/kpis')
      ? { new_regulations: 1, critical_changes: 1, pending_alerts: 0, open_tasks: 1, departments_impacted: 1, average_ai_confidence: 90 }
      : [];
    return Promise.resolve({ ok: true, json: () => Promise.resolve(data) });
  });
});

test('renders the live dashboard shell', async () => {
  render(<App />);
  expect(await screen.findByText(/regulatory pulse/i)).toBeInTheDocument();
});
