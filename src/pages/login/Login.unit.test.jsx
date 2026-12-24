import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';

import { MemoryRouter } from 'react-router';

import Login from './Login';
import { login } from '@/features/auth/authService';

// Mock the login service to control its response during tests
vi.mock('@/features/auth/authService', () => ({
  login: vi.fn(),
}));

// Renders the Login page inside a router
const renderLogin = () => {
  return render(
    <MemoryRouter>
      <Login />
    </MemoryRouter>
  );
};

describe('Login Page', () => {
  // Clears previous mock calls before each test
  beforeEach(() => {
    vi.clearAllMocks();
  });

  // Checks that the login form elements are displayed
  it('renders the login form correctly', () => {
    renderLogin();

    expect(screen.getByPlaceholderText('Enter your email')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter your password')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Sign In' })).toBeInTheDocument();
  });

  // Checks that users can enter their email and password
  it('updates the username and password fields', () => {
    renderLogin();

    const username = screen.getByPlaceholderText('Enter your email');
    const password = screen.getByPlaceholderText('Enter your password');

    fireEvent.change(username, { target: { value: 'test@example.com' } });
    fireEvent.change(password, { target: { value: 'password123' } });

    expect(username).toHaveValue('test@example.com');
    expect(password).toHaveValue('password123');
  });

  // Checks that a successful login displays the response message
  it('displays the login response on successful login', async () => {
    login.mockResolvedValue('Login successful');
    
    renderLogin();

    fireEvent.change(screen.getByPlaceholderText('Enter your email'), {
      target: { value: 'test@example.com' },
    });

    fireEvent.change(screen.getByPlaceholderText('Enter your password'), {
      target: { value: 'password123' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }));

    await waitFor(() => {
      expect(screen.getByText('Login successful')).toBeInTheDocument();
    });

    expect(login).toHaveBeenCalledWith('test@example.com', 'password123');
  });

  // Checks that an error message appears when login fails
  it('displays an error message when login fails', async () => {
    login.mockRejectedValue(new Error('Invalid credentials'));

    renderLogin();

    fireEvent.change(screen.getByPlaceholderText('Enter your email'), {
      target: { value: 'test@example.com' },
    });

    fireEvent.change(screen.getByPlaceholderText('Enter your password'), {
      target: { value: 'wrongpassword' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }));

    await waitFor(() => {
      expect(screen.getByText('Invalid credentials')).toBeInTheDocument();
    });
  });
});