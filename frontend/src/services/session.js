const STORAGE_KEYS = {
  accessToken: 'token',
  refreshToken: 'refreshToken',
  user: 'user',
};

export function getAccessToken() {
  return localStorage.getItem(STORAGE_KEYS.accessToken);
}

export function getRefreshToken() {
  return localStorage.getItem(STORAGE_KEYS.refreshToken);
}

function getStoredUser() {
  const rawUser = localStorage.getItem(STORAGE_KEYS.user);
  if (!rawUser) {
    return null;
  }

  try {
    return JSON.parse(rawUser);
  } catch (error) {
    clearAuthSession();
    return null;
  }
}

export function storeAuthSession(payload) {
  if (payload?.access_token) {
    localStorage.setItem(STORAGE_KEYS.accessToken, payload.access_token);
  }

  if (payload?.refresh_token) {
    localStorage.setItem(STORAGE_KEYS.refreshToken, payload.refresh_token);
  }

  if (payload?.user) {
    localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(payload.user));
  }
}

export function clearAuthSession() {
  Object.values(STORAGE_KEYS).forEach((key) => localStorage.removeItem(key));
}

export function hasStoredSession() {
  return Boolean(getAccessToken() && getStoredUser());
}
