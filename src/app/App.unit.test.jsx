import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';

// Mock page data used to test different routes
const { pages } = vi.hoisted(() => ({
  pages: [
    {
      path: '/',
      sitemap: true,
      element: 'Start page',
    },
    {
      path: '/login',
      sitemap: false,
      element: 'Login page',
    },
    {
      path: '/home',
      sitemap: true,
      element: 'Home page',
    },
    {
      path: '/home/account',
      sitemap: false,
      element: 'Account page',
    }
  ],
}));

// Mock the pages module with simple heading elements
vi.mock('@/app/pages', async () => {
  const React = await import('react');

  return {
    pages: pages.map(page => ({
      ...page,
      element: React.createElement('h1', null, page.element),
    })),
  };
});

import App from './App';

describe('App', () => {
  // Resets the theme before each test
  beforeEach(() => {
    document.documentElement.dataset.theme = '';
  });

  // Checks that the theater theme is applied
  it('applies the theater theme', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    expect(document.documentElement.dataset.theme).toBe('theater');
  });

  // Checks that the homepage uses the start CSS class
  it('uses the start class on the homepage', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    expect(container.querySelector('#page')).toHaveClass('start');
  });

  // Checks that nested paths are converted into CSS-friendly classes
  it('generates a CSS-friendly class from the pathname', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/home/account']}>
        <App />
      </MemoryRouter>
    );

    expect(container.querySelector('#page')).toHaveClass('home-account');
  });

  // Checks that the correct page is displayed for the current route
  it('renders the correct page', () => {
    render(
      <MemoryRouter initialEntries={['/login']}>
        <App />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { name: 'Login page' })
    ).toBeInTheDocument();
  });

  // Checks that pages excluded from the sitemap have a noindex meta tag
  it('renders noindex for pages excluded from the sitemap', () => {
    render(
      <MemoryRouter initialEntries={['/login']}>
        <App />
      </MemoryRouter>
    );

    expect(
      document.querySelector('meta[name="robots"]')
    ).toHaveAttribute('content', 'noindex');
  });

  // Checks that pages included in the sitemap do not have a noindex tag
  it('does not render noindex for pages included in the sitemap', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    expect(
      document.querySelector('meta[name="robots"]')
    ).not.toBeInTheDocument();
  });
});