export function validateLogin(username, password) {
  if (!username || !password) return "Username and password are required.";
  if (username.length < 3) return "Username must be at least 3 characters.";
  if (password.length < 4) return "Password must be at least 4 characters.";
  if (!/^[a-zA-Z0-9]+$/.test(username)) return "Username can only contain letters and numbers.";
  return null;
}
