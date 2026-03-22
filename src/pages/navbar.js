import { logout } from "../state/auth.js";

export function createNavbar(onLogout, currentPath) {
  const nav = document.createElement("nav");
  nav.style.display = "flex";
  nav.style.justifyContent = "space-between";
  nav.style.padding = "10px";
  nav.style.background = "#0f172a";
  nav.style.color = "#f8fafc";

  const title = document.createElement("span");
  title.textContent = "My App";

  const logoutBtn = document.createElement("button");
  logoutBtn.textContent = "Logout";
  logoutBtn.style.cursor = "pointer";
  logoutBtn.addEventListener("click", () => {
    logout();
    onLogout();
  });

  nav.append(title, logoutBtn);

  return nav;
}
