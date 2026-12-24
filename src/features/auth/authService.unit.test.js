import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import axios from 'axios'
import { login } from './authService'

// Mock Axios so no real HTTP requests are made
vi.mock('axios', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
  },
}))

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL

describe('login', () => {
  beforeEach(() => {
    vi.clearAllMocks()

    // Simulate a successful session initialization
    axios.get.mockResolvedValue({ status: 200 })

    // Simulate a successful login response
    axios.post.mockResolvedValue({
      data: { message: 'Login successful' },
    })

    // Provide a CSRF token in the browser cookie
    document.cookie = 'XSRF-TOKEN=test-csrf-token; path=/'
  })

  afterEach(() => {
    // Clean up the simulated cookie
    document.cookie = 'XSRF-TOKEN=; Max-Age=0; path=/'
  })

  // Checks that the session is initialized before the login request
  it('initializes the session before attempting login', async () => {
    await login('guest', 'password')

    expect(axios.get).toHaveBeenCalledWith(
      `${BACKEND_URL}`,
      {
        withCredentials: true,
      }
    )

    expect(axios.get.mock.invocationCallOrder[0])
      .toBeLessThan(axios.post.mock.invocationCallOrder[0])
  })

  // Checks that the correct username and password are sent
  it('sends the correct login credentials', async () => {
    await login('guest', 'password')

    const [url, formData] = axios.post.mock.calls[0]

    expect(url).toBe(`${BACKEND_URL}/login`)
    expect(formData.get('username')).toBe('guest')
    expect(formData.get('password')).toBe('password')
  })

  // Checks that the CSRF token is included in the request headers
  it('sends the CSRF token in the request headers', async () => {
    await login('guest', 'password')

    const [, , config] = axios.post.mock.calls[0]

    expect(config.headers['X-XSRF-TOKEN'])
      .toBe('test-csrf-token')
  })

  // Checks that credentials are enabled for both requests
  it('enables credentials for both requests', async () => {
    await login('guest', 'password')

    expect(axios.get.mock.calls[0][1].withCredentials)
      .toBe(true)

    expect(axios.post.mock.calls[0][2].withCredentials)
      .toBe(true)
  })

  // Checks that login credentials are sent in the correct format
  it('sends the credentials using form-urlencoded format', async () => {
    await login('guest', 'password')

    const [, , config] = axios.post.mock.calls[0]

    expect(config.headers['Content-Type'])
      .toBe('application/x-www-form-urlencoded')
  })

  // Checks that the backend response is returned after a successful login
  it('returns the backend response data on successful login', async () => {
    const result = await login('guest', 'password')

    expect(result).toEqual({
      message: 'Login successful',
    })
  })

  // Checks that the backend error message is thrown when login fails
  it('throws the backend error message when login fails', async () => {
    axios.post.mockRejectedValue({
      response: {
        data: 'Invalid username or password',
      },
    })

    await expect(login('guest', 'wrongpassword'))
      .rejects.toThrow('Invalid username or password')
  })

  // Checks that object-based backend errors are converted into JSON strings
  it('converts object-based backend errors into JSON strings', async () => {
    axios.post.mockRejectedValue({
      response: {
        data: { detail: 'Invalid credentials' },
      },
    })

    await expect(login('guest', 'wrongpassword'))
      .rejects.toThrow('{"detail":"Invalid credentials"}')
  })

  // Checks that network errors are handled correctly
  it('handles network errors without a server response', async () => {
    axios.post.mockRejectedValue(
      new Error('Network Error')
    )

    await expect(login('guest', 'password'))
      .rejects.toThrow('Network Error')
  })

  // Checks that login is not attempted if session initialization fails
  it('does not attempt login if session initialization fails', async () => {
    axios.get.mockRejectedValue(
      new Error('Session initialization failed')
    )

    await expect(login('guest', 'password'))
      .rejects.toThrow('Session initialization failed')

    expect(axios.post).not.toHaveBeenCalled()
  })

  // Checks that an empty CSRF token is sent when the cookie is missing
  it('sends an empty CSRF token when the cookie is missing', async () => {
    document.cookie = 'XSRF-TOKEN=; Max-Age=0; path=/'

    await login('guest', 'password')

    const [, , config] = axios.post.mock.calls[0]

    expect(config.headers['X-XSRF-TOKEN']).toBe('')
  })
})