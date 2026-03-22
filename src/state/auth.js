let _isLoggedIn = false;

const USERS = [
  { username: "user", password: "1234" },
  { username: "admin", password: "admin" },
];

export function login(username, password) {
  const user = USERS.find(u => u.username === username && u.password === password);
  if (user) {
    _isLoggedIn = true;
    return true;
  }
  return false;
}

export function logout() {
  _isLoggedIn = false;
}

export function isLoggedIn() {
  return _isLoggedIn;
}
