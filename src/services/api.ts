import Config from 'react-native-config';
// const API_URL = 'http://172.16.16.54:3000';

export async function login(payload: { email: string; password: string }) {
  console.log('API URL', Config.API_URL);
  const res = await fetch(`https://testapi.liftor.in/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  console.log(res);
  if (!res.ok) {
    throw new Error('Login failed');
  }

  return res.json();
}

export async function register(payload: {
  username: string;
  email: string;
  password: string;
}) {
  const res = await fetch(`https://testapi.liftor.in/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const err: any = await res.json();
    throw new Error(err.message || 'Registration failed');
  }

  return res.json();
}
