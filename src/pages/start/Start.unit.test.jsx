import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { MemoryRouter, useLocation } from 'react-router';

import Start from './Start';

// Displays the current route so navigation can be tested
const LocationDisplay = () => {
  const location = useLocation();

  return <div data-testid="location">{location.pathname}</div>;
};

// Renders the Start page inside a router.
const renderStart = () => {
  return render(
    <MemoryRouter>
      <Start />
      <LocationDisplay />
    </MemoryRouter>
  );
};

describe('Start Page', () => {
  // Checks that the main text and start button are displayed
  it('renders the start page correctly', () => {
    renderStart();

    expect(screen.getByText('A platform for film lovers, made by film lovers.')).toBeInTheDocument();
    expect(screen.getByText("Get started — it's free!")).toBeInTheDocument();
  });

  // Checks that clicking the start button navigates to the login page
  it('navigates to the login page', () => {
    renderStart();

    const startButton = screen.getByText("Get started — it's free!");
    fireEvent.click(startButton);

    expect(screen.getByTestId('location')).toHaveTextContent('/login');
  });
});