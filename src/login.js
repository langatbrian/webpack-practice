// in login.js
import { login } from "../state/auth.js";
import { validateLogin } from "../utils/validate.js";

export function renderLogin(app, onSuccess) {
  app.innerHTML = "";

  const container = document.createElement("div");

  const title = document.createElement("h2");
  title.textContent = "Login";

  const usernameInput = document.createElement("input");
  usernameInput.placeholder = "Username";

  const passwordInput = document.createElement("input");
  passwordInput.type = "password";
  passwordInput.placeholder = "Password";

  const button = document.createElement("button");
  button.textContent = "Login";

  const error = document.createElement("p");
  error.style.color = "red";

  button.addEventListener("click", () => {
    const username = usernameInput.value.trim();
    const password = passwordInput.value;
    error.textContent = "";

    const validationError = validateLogin(username, password);
    if (validationError) {
      error.textContent = validationError;
      return;
    }

    button.disabled = true;
    button.textContent = "Logging in...";

    setTimeout(() => {
      const success = login(username, password);
      if (!success) {
        error.textContent = "Invalid credentials";
        button.disabled = false;
        button.textContent = "Login";
        return;
      }

      button.textContent = "Success!";
      setTimeout(() => onSuccess(), 300);
    }, 500);
  });

  container.append(title, usernameInput, passwordInput, button, error);
  app.appendChild(container);
}
