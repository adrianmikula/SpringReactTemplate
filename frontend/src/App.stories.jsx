import { expect, within, waitFor } from '@storybook/test';
import App from './App';

// Mock fetch globally for all stories
const mockFetch = (url) => {
  if (url.includes('/api/statistics')) {
    return Promise.resolve({
      ok: true,
      json: async () => ({
        totalRepositories: 5,
        totalBugFindings: 12,
        totalBounties: 3,
        totalPRs: 8,
      }),
    });
  }
  if (url.includes('/api/bug-findings/needs-review')) {
    return Promise.resolve({
      ok: true,
      json: async () => [],
    });
  }
  if (url.includes('/api/bug-findings/low-confidence-fix')) {
    return Promise.resolve({
      ok: true,
      json: async () => [],
    });
  }
  if (url.includes('/api/bounties/claimed')) {
    return Promise.resolve({
      ok: true,
      json: async () => [],
    });
  }
  if (url.includes('/api/prs/history')) {
    return Promise.resolve({
      ok: true,
      json: async () => [],
    });
  }
  return Promise.reject(new Error('Unknown API endpoint'));
};

// Set up fetch mock before any stories run
if (typeof window !== 'undefined') {
  const originalFetch = window.fetch;
  window.fetch = mockFetch;
}

export default {
  title: 'App',
  component: App,
  parameters: {
    layout: 'fullscreen',
  },
};

export const Default = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    
    // Wait for the component to finish loading and check that the main heading is present
    await waitFor(
      async () => {
        const heading = canvas.getByText('Bug Bounty Finder');
        expect(heading).toBeInTheDocument();
      },
      { timeout: 3000 }
    );

    // Basic assertion: Check that the description text is present
    const description = canvas.getByText(/Monitor and manage CVE bug findings/i);
    expect(description).toBeInTheDocument();
  },
};

