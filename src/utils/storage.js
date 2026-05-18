const AUTH_STORAGE_KEY = 'user'

export function getStoredUser() {
  if (typeof window === 'undefined') return null

  try {
    const rawValue = window.localStorage.getItem(AUTH_STORAGE_KEY)
    return rawValue ? JSON.parse(rawValue) : null
  } catch {
    return null
  }
}

export function setStoredUser(user) {
  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user))
}

export function clearStoredUser() {
  window.localStorage.removeItem(AUTH_STORAGE_KEY)
}

export { AUTH_STORAGE_KEY }
