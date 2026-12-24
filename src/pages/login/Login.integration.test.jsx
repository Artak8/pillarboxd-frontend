import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';

import { MemoryRouter } from 'react-router';

import axios from 'axios';

import Login from './Login';

// Mock Axios so no real HTTP requests are made
vi.mock('axios', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
  },
}));

describe('Login integration tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    document.cookie = 'XSRF-TOKEN=';
  });

  // Checks that a user can log in successfully and see the response
  it('logs in successfully and displays the response', async () => {
    axios.get.mockResolvedValue({});

    axios.post.mockResolvedValue({
      data: 'Login successful',
    });

    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByPlaceholderText('Enter your email'), {
      target: { value: 'user@example.com' },
    });

    fireEvent.change(screen.getByPlaceholderText('Enter your password'), {
      target: { value: 'password123' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }));

    await waitFor(() => {
      expect(screen.getByText('Login successful')).toBeInTheDocument();
    });

    // Checks that both the session and login requests were made
    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(axios.post).toHaveBeenCalledTimes(1);

    expect(axios.post).toHaveBeenCalledWith(
      expect.stringContaining('/login'),
      expect.any(URLSearchParams),
      expect.objectContaining({
        withCredentials: true,
      })
    );

    // Checks that the correct credentials were submitted
    const submittedData = axios.post.mock.calls[0][1];

    expect(submittedData.get('username')).toBe('user@example.com');
    expect(submittedData.get('password')).toBe('password123');
  });

  // Checks that the backend error is displayed when login fails
  it('displays the backend error when login fails', async () => {
    axios.get.mockResolvedValue({});

    axios.post.mockRejectedValue({
      response: {
        data: 'Invalid username or password',
      },
    });

    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByPlaceholderText('Enter your email'), {
      target: { value: 'wrong@example.com' },
    });

    fireEvent.change(screen.getByPlaceholderText('Enter your password'), {
      target: { value: 'wrongpassword' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }));

    await waitFor(() => {
      expect(
        screen.getByText('Invalid username or password')
      ).toBeInTheDocument();
    });
  });

  // Checks that the CSRF token is retrieved from cookies and sent with the request
  it('retrieves the CSRF token from cookies and sends it with the login request', async () => {
    document.cookie = 'XSRF-TOKEN=test-csrf-token';

    axios.get.mockResolvedValue({});

    axios.post.mockResolvedValue({
      data: 'Login successful',
    });

    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByPlaceholderText('Enter your email'), {
      target: { value: 'user@example.com' },
    });

    fireEvent.change(screen.getByPlaceholderText('Enter your password'), {
      target: { value: 'password123' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Sign In' }));

    await waitFor(() => {
      expect(axios.post).toHaveBeenCalled();
    });

    expect(axios.post.mock.calls[0][2].headers).toEqual(
      expect.objectContaining({
        'X-XSRF-TOKEN': 'test-csrf-token',
        'Content-Type': 'application/x-www-form-urlencoded',
      })
    );
  });
});