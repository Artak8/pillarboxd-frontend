
import { useState } from "react";
import axios from "axios";

import Input from '../../components/input/Input';
import Button from '../../components/button/Button';

import './Login.scss';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

function getCsrfToken() {
  const match = document.cookie.match(/(^|;\s*)XSRF-TOKEN=([^;]*)/);
  return match ? decodeURIComponent(match[2]) : '';
}

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [result, setResult] = useState('');

  const login = async (username, password) => {
    try {
      await axios.get(`${BACKEND_URL}/ping`, {
        withCredentials: true,
      });

      const formData = new URLSearchParams();
      formData.append('username', username);
      formData.append('password', password);

      const response = await axios.post(
        `${BACKEND_URL}/login`,
        formData,
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'X-XSRF-TOKEN': getCsrfToken(),
          },
          withCredentials: true,
        }
      );

      setResult(response.data);
      console.log('Logged in! Session cookie stored.');

    } catch (err) {
      if (err.response) {
        setResult(
          typeof err.response.data === 'string'
            ? err.response.data
            : JSON.stringify(err.response.data)
        );
      } else {
        setResult(err.message);
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    login(username, password);
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <Input
          id="username"
          name="username"
          type="text"
          autoComplete="username"
          placeholder="Enter your username"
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

      <p id="result">{result}</p>
    </>
  );
}

export default Login;