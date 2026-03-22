// In src/index.js
import { renderLogin } from './pages/login.js';
import './styles/main.css';

import { renderDashboard } from "./ui/dashboard.js";
import { createNavbar } from "./ui/navbar.js";
import { isLoggedIn } from "./state/auth.js";

const app = document.getElementById("app");

// Routes config
const routes = {
  "/login": {
    render: () => renderLogin(content, () => navigate("/dashboard")),
    protected: false,
  },
  "/dashboard": {
    render: () => renderDashboard(content),
    protected: true,
  },
};

// Container for dynamic content below navbar
const content = document.createElement("div");
content.id = "content";

/**
 * Navigate to a given route
 * @param {string} route
 */
function navigate(route) {
  if (window.location.pathname !== route) {
    window.history.pushState({}, "", route);
  }
  renderApp();
}

/**
 * Main render function
 */
function renderApp() {
  const path = window.location.pathname;
  const route = routes[path];

  if (!route) {
    navigate("/dashboard");
    return;
  }

  if (route.protected && !isLoggedIn()) {
    navigate("/login");
    return;
  }

  app.innerHTML = "";

  if (isLoggedIn()) {
    const navbar = createNavbar(() => navigate("/login"), path);
    app.appendChild(navbar);
  }

  content.innerHTML = "";
  app.appendChild(content);

  route.render();
}

// Handle back/forward buttons
window.addEventListener("popstate", renderApp);

// Initial render
renderApp();
