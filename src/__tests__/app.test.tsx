import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import App from '@/App';
import i18n from '@/i18n';

function renderRoute(initialEntry = '/') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <App />
    </MemoryRouter>,
  );
}

describe('nvclab-web application', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('en');
    document.documentElement.dir = 'ltr';
  });

  it('renders overview with service registry and zero axe violations', async () => {
    const { container } = renderRoute('/');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /Independent web apps/i,
    );
    const table = screen.getByRole('table');
    expect(within(table).getByText('HubSupports')).toBeInTheDocument();
    expect(within(table).getByText('GameHub')).toBeInTheDocument();
    expect(within(table).getByText('idwick')).toBeInTheDocument();
    expect(within(table).getByText('NvcLab Docs')).toBeInTheDocument();

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('navigates to /products, filters by deployment model and search, and renders empty state', async () => {
    const user = userEvent.setup();
    renderRoute('/products');

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /Maintained services/i,
    );
    await user.click(screen.getByRole('button', { name: 'Self-hosted' }));
    expect(screen.getByRole('heading', { name: 'idwick' })).toBeInTheDocument();
    expect(screen.getByText('v1.0.0')).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'GameHub' })).not.toBeInTheDocument();

    const search = screen.getByRole('searchbox');
    await user.type(search, 'nonexistent-service');
    expect(screen.getByText(/No matching products/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Reset filters/i }));
    expect(screen.getByRole('heading', { name: 'GameHub' })).toBeInTheDocument();
  });

  it('copies git clone command on /open-source with aria-live feedback', async () => {
    const user = userEvent.setup();
    const writeText = vi.spyOn(navigator.clipboard, 'writeText').mockResolvedValue(undefined);
    renderRoute('/open-source');

    const copyBtn = screen.getByRole('button', { name: /Copy clone command for idwick/i });
    await user.click(copyBtn);

    expect(writeText).toHaveBeenCalledWith('git clone https://github.com/NvcLab/idwick.git');
    expect(screen.getByRole('status')).toHaveTextContent(/Copied/i);
  });

  it('switches language to Russian and supports ?dir=rtl', async () => {
    const user = userEvent.setup();
    renderRoute('/principles?dir=rtl');

    expect(document.documentElement.dir).toBe('rtl');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /How NvcLab builds/i,
    );

    await user.click(screen.getByRole('button', { name: 'ru' }));
    expect(document.documentElement.lang).toBe('ru');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /Как NvcLab проектирует/i,
    );
  });

  it('renders 404 page for unknown routes', () => {
    renderRoute('/does-not-exist');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Page not found/i);
    expect(screen.getByRole('link', { name: /Return to overview/i })).toHaveAttribute('href', '/');
  });
});
