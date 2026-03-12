// Scripts/loginForm.js
export function initLoginForm({ onLoginSuccess, showToast, closeModal }) {
  const loginForm = document.getElementById("loginForm");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");

  function showError(el, msg) {
    el.textContent = msg;
    el.style.display = "block";
  }

  function hideError(el) {
    el.textContent = "";
    el.style.display = "none";
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  }

  function validate() {
    let ok = true;

    if (!nameInput.value.trim()) {
      showError(nameError, "⚠ Name is required");
      ok = false;
    } else hideError(nameError);

    if (!isValidEmail(emailInput.value.trim())) {
      showError(emailError, "⚠ Enter a valid email");
      ok = false;
    } else hideError(emailError);

    if (passwordInput.value.length < 6) {
      showError(passwordError, "⚠ Password must be at least 6 characters");
      ok = false;
    } else hideError(passwordError);

    return ok;
  }

  // submit
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validate()) return;

    const user = {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
    };

    localStorage.setItem("userDetails", JSON.stringify(user));
    localStorage.setItem("isLoggedIn", "true");

    passwordInput.value = "";

    // tell index.js login succeeded
    onLoginSuccess(user);

    // optional toast here (index.js already shows toast)
    // showToast("Login successful ✅");
    // closeModal();
  });
}
