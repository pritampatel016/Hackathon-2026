const apiBaseUrl = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8000/api/v1';
const sessionKey = 'regulatory-pulse-session';

export function getSession() {
  const stored = sessionStorage.getItem(sessionKey);
  return stored ? JSON.parse(stored) : null;
}

export function clearSession() {
  sessionStorage.removeItem(sessionKey);
}

export async function signIn(email, password) {
  const response = await fetch(`${apiBaseUrl}/auth/development-login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.detail || 'Unable to sign in.');
  const session = {
    accessToken: result.access_token,
    displayName: result.display_name,
    role: result.role,
  };
  sessionStorage.setItem(sessionKey, JSON.stringify(session));
  return session;
}
