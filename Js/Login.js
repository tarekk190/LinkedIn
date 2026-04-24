
document.addEventListener("DOMContentLoaded", () => {
  const loginBtn  = document.querySelector("button.bg-main");
  const emailInput = document.getElementById("floatingInput");
  const passInput  = document.getElementById("floatingPassword");
  const keepCheck  = document.getElementById("keepLoggedIn");

  // ── helpers ──────────────────────────────────────────────
  function showError(msg) {
    let el = document.getElementById("loginError");
    if (!el) {
      el = document.createElement("p");
      el.id = "loginError";
      el.style.cssText = "color:red;font-weight:bold;text-align:center;margin-top:12px;font-size:14px;";
      loginBtn.insertAdjacentElement("afterend", el);
    }
    el.textContent = msg;
  }

  function clearError() {
    const el = document.getElementById("loginError");
    if (el) el.textContent = "";
  }

  function getUsers() {
    return JSON.parse(localStorage.getItem("linkedin_users") || "[]");
  }

  // ── redirect if already logged in ───────────────────────
  const session = localStorage.getItem("linkedin_session");
  if (session) {
    window.location.href = "./Home.html";
    return;
  }

  // ── login handler ────────────────────────────────────────
  loginBtn.addEventListener("click", () => {
    clearError();
    const email    = emailInput.value.trim().toLowerCase();
    const password = passInput.value;

    if (!email || !password) {
      showError("يرجى إدخال البريد الإلكتروني وكلمة المرور.");
      return;
    }

    const users = getUsers();
    const user  = users.find(u => u.email === email && u.password === password);

    if (!user) {
      showError("البريد الإلكتروني أو كلمة المرور غير صحيحة.");
      passInput.value = "";
      passInput.focus();
      return;
    }

    // حفظ الجلسة
    const sessionData = {
      userId:    user.id,
      email:     user.email,
      name:      user.name,
      headline:  user.headline,
      avatar:    user.avatar,
      keepAlive: keepCheck ? keepCheck.checked : false
    };

    if (keepCheck && keepCheck.checked) {
      localStorage.setItem("linkedin_session", JSON.stringify(sessionData));
    } else {
      sessionStorage.setItem("linkedin_session", JSON.stringify(sessionData));
      localStorage.setItem("linkedin_session", JSON.stringify(sessionData));
    }

    window.location.href = "./Home.html";
  });

  // ── Enter key support ────────────────────────────────────
  [emailInput, passInput].forEach(input => {
    input.addEventListener("keydown", e => {
      if (e.key === "Enter") loginBtn.click();
    });
  });

  // ── clear error on typing ────────────────────────────────
  [emailInput, passInput].forEach(input => {
    input.addEventListener("input", clearError);
  });
});
