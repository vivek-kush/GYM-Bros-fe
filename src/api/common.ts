// Common API helpers for adding user headers

export function getUserIdHeader() {
  const userId = localStorage.getItem("userId");
  return userId ? { userId } : {};
}
