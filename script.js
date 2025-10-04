document.addEventListener("DOMContentLoaded", () => {
  const currentUser = localStorage.getItem("user");
  const authBtn = document.querySelector(".auth-btn");

  if (currentUser) {
    const user = JSON.parse(currentUser);
    if (authBtn) {
      authBtn.innerHTML = `
        <span>Halo, ${user.role === "admin" ? "Admin TENNESA" : user.email}</span>
        <a href="#" id="logout" class="register">Logout</a>
      `;
      document.getElementById("logout").addEventListener("click", () => {
        localStorage.removeItem("user");
        window.location.href = "login.html";
      });
    }

    // 🚨 Redirect otomatis kalau role salah
    if (user.role === "admin" && window.location.pathname.includes("user.html")) {
      window.location.href = "admin.html";
    }
    if (user.role === "user" && window.location.pathname.includes("admin.html")) {
      window.location.href = "user.html";
    }
  } else {
    // Kalau belum login, paksa ke login.html
    if (!window.location.pathname.includes("login.html") &&
        !window.location.pathname.includes("register.html")) {
      window.location.href = "login.html";
    }
  }

  // Login form handler
  const loginForm = document.querySelector("form");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = loginForm.querySelector("input[type='email']").value;
      const password = loginForm.querySelector("input[type='password']").value;

      let role = "user";
      let redirect = "user.html";

      if (email === "admin@tennesa.com") {
        role = "admin";
        redirect = "admin.html";
      }

      localStorage.setItem("user", JSON.stringify({ email, role, name: "John Doe" }));
      window.location.href = redirect;
    });
  }
});