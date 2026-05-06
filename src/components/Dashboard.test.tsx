import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Dashboard } from './Dashboard';

describe('Dashboard', () => {
  it('renders the core portfolio dashboard sections', async () => {
    render(<Dashboard />);

    expect(screen.getByRole('heading', { name: /turning messy service requests/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /what to review/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/queue summary/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /filter requests/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/prioritized requests/i)).toBeInTheDocument();
    expect(await screen.findByText(/review now and assign an owner/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /small scope, visible decisions/i })).toBeInTheDocument();
  });

  it('shows an empty state when filters narrow the queue to no matching requests', async () => {
    render(<Dashboard />);

    fireEvent.change(screen.getByLabelText('Priority'), { target: { value: 'critical' } });
    fireEvent.change(screen.getByLabelText('Status'), { target: { value: 'resolved' } });

    expect(await screen.findByText(/no requests match these filters/i)).toBeInTheDocument();
    expect(screen.getByText(/clear a filter/i)).toBeInTheDocument();
  });

  it('updates the detail panel when a different request is selected', async () => {
    render(<Dashboard />);

    const requestButton = screen.getByRole('button', {
      name: /document request missing key details/i
    });

    fireEvent.click(requestButton);

    const detailPanel = await screen.findByRole('complementary');

    expect(within(detailPanel).getByText(/ask for the missing details/i)).toBeInTheDocument();
    expect(within(detailPanel).getByText(/missing details require clarification/i)).toBeInTheDocument();
    expect(within(detailPanel).getByText(/overloaded capacity affects the next action/i)).toBeInTheDocument();
  });
});
