const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const errorMessage = document.getElementById("errorMessage");
const togglePasswordBtn = document.getElementById("togglePassword");
const iconEyeClosed = document.getElementById("iconEyeClosed");
const iconEyeOpen = document.getElementById("iconEyeOpen");

const DASHBOARD_PATH = "pages/dashboard.html";

const showPassword = () => {
  passwordInput.type = "text";
  iconEyeClosed.classList.add("icon-hidden");
  iconEyeOpen.classList.remove("icon-hidden");
  togglePasswordBtn.setAttribute("aria-label", "Sembunyikan sandi");
  togglePasswordBtn.setAttribute("aria-pressed", "true");
};

const hidePassword = () => {
  passwordInput.type = "password";
  iconEyeClosed.classList.remove("icon-hidden");
  iconEyeOpen.classList.add("icon-hidden");
  togglePasswordBtn.setAttribute("aria-label", "Tampilkan sandi");
  togglePasswordBtn.setAttribute("aria-pressed", "false");
};

const handleTogglePassword = () => {
  if (passwordInput.type === "password") {
    showPassword();
  } else {
    hidePassword();
  }
};

const findMatchingUser = (username, password) => {
  const users = window.dataPengguna || [];
  return users.find(
    (user) => user.username === username && user.password === password
  );
};

const showLoginError = () => {
  errorMessage.textContent = "Username atau password salah!";
  passwordInput.value = "";
  passwordInput.focus();
};

const handleLoginSubmit = (event) => {
  event.preventDefault();

  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();

  errorMessage.textContent = "";

  const matchedUser = findMatchingUser(username, password);

  if (matchedUser) {
    sessionStorage.setItem("isLoggedIn", "true");
    sessionStorage.setItem("currentUser", matchedUser.namaLengkap);
    window.location.href = DASHBOARD_PATH;
    return;
  }

  showLoginError();
};

const isOnLoginPage = () => {
  const path = window.location.pathname;
  return path.endsWith("index.html") || path.endsWith("/");
};

const guardLoginPage = () => {
  const isLoggedIn = sessionStorage.getItem("isLoggedIn") === "true";
  if (isLoggedIn && isOnLoginPage()) {
    window.location.href = DASHBOARD_PATH;
  }
};

const bindLoginForm = () => {
  if (togglePasswordBtn) {
    togglePasswordBtn.addEventListener("click", handleTogglePassword);
  }
  if (loginForm) {
    loginForm.addEventListener("submit", handleLoginSubmit);
  }
};

bindLoginForm();
guardLoginPage();