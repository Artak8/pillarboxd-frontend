import { useState } from 'react';

import { login } from '@/features/auth/authService';

import Input from '@/components/ui/input';
import Button from '@/components/ui/button';

import './Login.scss';

function Login() {
  // Store the user's credentials and the login result.
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [result, setResult] = useState("");

  // Handle form submission and authenticate the user.
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await login(username, password);

      setResult(response);
      console.log("Logged in! Session cookie stored.");
    } catch (err) {
      // Display any errors returned by the login service.
      setResult(err.message);
    }
  };

  return (
    <>
      {/* Login form with controlled username and password inputs. */}
      <form id="login-form" onSubmit={handleSubmit}>
        <Input
          id="username"
          name="username"
          type="text"
          autoComplete="username"
          placeholder="Enter your email"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <Button id="signin-button" type="submit">
          Sign In
        </Button>
      </form>

      {/* Display the login response or any error messages. */}
      <p id="result">{result}</p>
    </>
  );
}

export default Login;