
document.addEventListener("DOMContentLoaded", () => {
  const registerBtn = document.querySelector("button[type='button'].bg-main");
  const emailInput  = document.getElementById("floatingInput");
  const passInput   = document.getElementById("floatingPassword");
  const msgEl       = document.getElementById("registerMessage");

  // ── helpers ──────────────────────────────────────────────
  function showMsg(text, color = "red") {
    msgEl.textContent = text;
    msgEl.style.color = color;
  }

  function getUsers() {
    return JSON.parse(localStorage.getItem("linkedin_users") || "[]");
  }

  function saveUsers(users) {
    localStorage.setItem("linkedin_users", JSON.stringify(users));
  }

  // ── validation ───────────────────────────────────────────
  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  }

  function validatePassword(pass) {
    return pass.length >= 6;
  }

  // ── register handler ─────────────────────────────────────
  registerBtn.addEventListener("click", () => {
    const email    = emailInput.value.trim();
    const password = passInput.value;

    // تحقق من الإيميل
    if (!email) {
      showMsg("يرجى إدخال البريد الإلكتروني.");
      emailInput.focus();
      return;
    }
    if (!validateEmail(email)) {
      showMsg("البريد الإلكتروني غير صحيح.");
      emailInput.focus();
      return;
    }

    // تحقق من الباسورد
    if (!password) {
      showMsg("يرجى إدخال كلمة المرور.");
      passInput.focus();
      return;
    }
    if (!validatePassword(password)) {
      showMsg("كلمة المرور يجب أن تكون 6 أحرف على الأقل.");
      passInput.focus();
      return;
    }

    // تحقق إن الإيميل مش مسجّل قبل كده
    const users = getUsers();
    const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      showMsg("هذا البريد مسجّل بالفعل، يمكنك تسجيل الدخول.");
      return;
    }

    // إنشاء المستخدم وحفظه
    const newUser = {
      id:        Date.now(),
      email:     email.toLowerCase(),
      password:  password,          // في التطبيق الحقيقي يُشفَّر
      name:      email.split("@")[0],
      headline:  "مستخدم LinkedIn جديد",
      avatar:    `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(email)}`,
      connections: [],
      posts:     [],
      joinedAt:  new Date().toISOString()
    };

    users.push(newUser);
    saveUsers(users);

    showMsg("تم التسجيل بنجاح! جارٍ توجيهك لتسجيل الدخول…", "#0A66C2");

    setTimeout(() => {
      window.location.href = "./Login.html";
    }, 1500);
  });

  [emailInput, passInput].forEach(input => {
    input.addEventListener("keydown", e => {
      if (e.key === "Enter") registerBtn.click();
    });
  });
});
