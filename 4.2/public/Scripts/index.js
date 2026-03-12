// public/Scripts/index.js (MODULE)

// imports
import { initLoginForm } from "./loginForm.js";
import { createTaskComponent } from "./tasksComponent.js";
import { createSuggestedTaskComponent } from "./suggestedTaskComponent.js";
import { initMoodSelector, getMoodValue } from "./moodSelecter.js";

/********************
  SELECT ELEMENTS (AUTH MODAL)
********************/
const overlay = document.getElementById("overlay");
const closeBtn = document.getElementById("closeBtn");

const profileBtn = document.getElementById("profileBtn");
const logoutBtn = document.getElementById("logoutBtn");

// If you don't have logoutInsideModalBtn in this module, it may be null in 4.2
const logoutInsideModalBtn = document.getElementById("logoutInsideModalBtn");

const protectedArea = document.getElementById("protectedArea");
const welcomeUser = document.getElementById("welcomeUser");

const toast = document.getElementById("toast");

// modal labels/titles
const modalLabel = document.getElementById("modalLabel");

const loginTitle = document.getElementById("loginTitle");
const loginSubtitle = document.getElementById("loginSubtitle");

const profileTitle = document.getElementById("profileTitle");
const profileSubtitle = document.getElementById("profileSubtitle");

const taskTitle = document.getElementById("taskTitle");
const taskSubtitle = document.getElementById("taskSubtitle");

const editTaskTitle = document.getElementById("editTaskTitle");
const editTaskSubtitle = document.getElementById("editTaskSubtitle");

// mood modal titles (for 4.2 partial)
const moodTitle = document.getElementById("moodTitle");
const moodSubtitle = document.getElementById("moodSubtitle");

// forms
const loginForm = document.getElementById("loginForm");
const editProfileForm = document.getElementById("editProfileForm");
const taskForm = document.getElementById("taskForm");
const editTaskForm = document.getElementById("editTaskForm");
const moodForm = document.getElementById("moodForm");

// edit profile inputs/errors
const editName = document.getElementById("editName");
const editEmail = document.getElementById("editEmail");
const editNameError = document.getElementById("editNameError");
const editEmailError = document.getElementById("editEmailError");

/********************
  TASK UI ELEMENTS
********************/
const addTaskBtn = document.getElementById("addTaskBtn");
const cancelTaskBtn = document.getElementById("cancelTaskBtn");

const tasksContainer = document.getElementById("tasksContainer");

const completedBoard = document.getElementById("completedBoard");
const completedTasksContainer = document.getElementById("completedTasksContainer");
const showCompletedBtn = document.getElementById("showCompletedBtn");

const completeAllBtn = document.getElementById("completeAllBtn");

/********************
  CREATE TASK INPUTS
********************/
const taskName = document.getElementById("taskName");
const taskDuration = document.getElementById("taskDuration");
const taskTime = document.getElementById("taskTime");

const taskNameError = document.getElementById("taskNameError");
const taskDurationError = document.getElementById("taskDurationError");
const taskTimeError = document.getElementById("taskTimeError");

/********************
  EDIT TASK INPUTS
********************/
const editTaskName = document.getElementById("editTaskName");
const editTaskDuration = document.getElementById("editTaskDuration");
const editTaskTime = document.getElementById("editTaskTime");

const editTaskNameError = document.getElementById("editTaskNameError");
const editTaskDurationError = document.getElementById("editTaskDurationError");
const editTaskTimeError = document.getElementById("editTaskTimeError");

const cancelEditTaskBtn = document.getElementById("cancelEditTaskBtn");

let editingTaskId = null;

/********************
  WEATHER UI
********************/
const weatherBtn = document.getElementById("weatherBtn");
const weatherOverlay = document.getElementById("weatherOverlay");
const weatherCloseBtn = document.getElementById("weatherCloseBtn");

const weatherTemp = document.getElementById("weatherTemp");
const weatherCond = document.getElementById("weatherCond");
const weatherHumidity = document.getElementById("weatherHumidity");

let currentWeather = null;

/********************
  SUGGESTED TASKS
********************/
const suggestionsContainer =
  document.getElementById("suggestionsContainer") ||
  document.getElementById("suggestedTasksContainer"); // 4.2 partial uses this id

/********************
  MOOD UI ELEMENTS
********************/
const moodBtn = document.getElementById("moodBtn");
const moodEmoji = document.getElementById("moodEmoji");
const moodRange = document.getElementById("moodRange");
const moodLabel = document.getElementById("moodLabel");
const saveMoodBtn = document.getElementById("saveMoodBtn");
const cancelMoodBtn = document.getElementById("cancelMoodBtn");

/********************
  TOAST
********************/
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

/********************
  MODAL OPEN / CLOSE
********************/
function openModal() {
  if (overlay) overlay.style.display = "grid";
}

function closeModal() {
  if (overlay) overlay.style.display = "none";
}

/********************
  MODAL SECTION SWITCHING
  (Login / Task / Mood)
********************/
function hideAllTitles() {
  if (loginTitle) loginTitle.style.display = "none";
  if (loginSubtitle) loginSubtitle.style.display = "none";

  if (profileTitle) profileTitle.style.display = "none";
  if (profileSubtitle) profileSubtitle.style.display = "none";

  if (taskTitle) taskTitle.style.display = "none";
  if (taskSubtitle) taskSubtitle.style.display = "none";

  if (editTaskTitle) editTaskTitle.style.display = "none";
  if (editTaskSubtitle) editTaskSubtitle.style.display = "none";

  if (moodTitle) moodTitle.style.display = "none";
  if (moodSubtitle) moodSubtitle.style.display = "none";
}

function hideAllForms() {
  if (loginForm) loginForm.style.display = "none";
  if (editProfileForm) editProfileForm.style.display = "none";
  if (taskForm) taskForm.style.display = "none";
  if (editTaskForm) editTaskForm.style.display = "none";
  if (moodForm) moodForm.style.display = "none";
}

// Generic open section (required by mood/task modules)
function openModalSection(label, titleEl, subtitleEl, formEl) {
  if (modalLabel) modalLabel.textContent = label;
  hideAllTitles();
  hideAllForms();

  if (titleEl) titleEl.style.display = "block";
  if (subtitleEl) subtitleEl.style.display = "block";
  if (formEl) formEl.style.display = "flex";

  openModal();
}

/********************
  STORAGE: USER
********************/
function getStoredUser() {
  return JSON.parse(localStorage.getItem("userDetails") || "null");
}

function isLoggedIn() {
  return localStorage.getItem("isLoggedIn") === "true";
}

/********************
  STORAGE: TASKS
********************/
function getTasks() {
  return JSON.parse(localStorage.getItem("tasks") || "[]");
}

function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

/********************
  UI STATES (LOGIN/LOGOUT)
********************/
function setLoggedOutUI() {
  if (welcomeUser) welcomeUser.textContent = "Guest.";
  if (protectedArea) protectedArea.style.display = "none";
  if (logoutBtn) logoutBtn.style.display = "none";
}

function setLoggedInUI(user) {
  if (welcomeUser)
    welcomeUser.textContent = (user?.name ? user.name : "User") + ".";
  if (protectedArea) protectedArea.style.display = "grid";
  if (logoutBtn) logoutBtn.style.display = "grid";
}

/********************
  LOGOUT
********************/
function logoutAndShowLogin() {
  localStorage.removeItem("userDetails");
  localStorage.removeItem("isLoggedIn");
  setLoggedOutUI();
  showLoginUIInModal();
  openModal();
  showToast("Logged out ✅");
}

/********************
  SHOW LOGIN / PROFILE / TASK / EDIT TASK
********************/
function showLoginUIInModal() {
  openModalSection("Login", loginTitle, loginSubtitle, loginForm);
}

function showProfileUIInModal(user) {
  if (modalLabel) modalLabel.textContent = "Profile Settings";
  hideAllTitles();
  hideAllForms();

  if (profileTitle) profileTitle.style.display = "block";
  if (profileSubtitle) profileSubtitle.style.display = "block";
  if (editProfileForm) editProfileForm.style.display = "flex";

  if (editName) editName.value = user?.name || "";
  if (editEmail) editEmail.value = user?.email || "";

  hideError(editNameError);
  hideError(editEmailError);

  openModal();
}

function showTaskUIInModal() {
  openModalSection("Add Task", taskTitle, taskSubtitle, taskForm);

  hideError(taskNameError);
  hideError(taskDurationError);
  hideError(taskTimeError);
}

function showEditTaskUIInModal(task) {
  if (modalLabel) modalLabel.textContent = "Edit Task";
  hideAllTitles();
  hideAllForms();

  if (editTaskTitle) editTaskTitle.style.display = "block";
  if (editTaskSubtitle) editTaskSubtitle.style.display = "block";
  if (editTaskForm) editTaskForm.style.display = "flex";

  editingTaskId = task.id;

  if (editTaskName) editTaskName.value = task.name || "";
  if (editTaskDuration) editTaskDuration.value = task.duration ?? "";
  if (editTaskTime) editTaskTime.value = task.time || "";

  hideError(editTaskNameError);
  hideError(editTaskDurationError);
  hideError(editTaskTimeError);

  openModal();
}

/********************
  VALIDATION HELPERS
********************/
function showError(el, msg) {
  if (!el) return;
  el.textContent = msg;
  el.style.display = "block";
}

function hideError(el) {
  if (!el) return;
  el.textContent = "";
  el.style.display = "none";
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

/********************
  EDIT PROFILE VALIDATION + SAVE
********************/
function validateEditProfile() {
  let ok = true;

  if (!editName?.value?.trim()) {
    showError(editNameError, "⚠ Name is required");
    ok = false;
  } else hideError(editNameError);

  if (!isValidEmail(editEmail?.value?.trim() || "")) {
    showError(editEmailError, "⚠ Enter a valid email");
    ok = false;
  } else hideError(editEmailError);

  return ok;
}

editProfileForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validateEditProfile()) return;

  const updatedUser = {
    name: editName.value.trim(),
    email: editEmail.value.trim(),
  };

  localStorage.setItem("userDetails", JSON.stringify(updatedUser));
  localStorage.setItem("isLoggedIn", "true");

  setLoggedInUI(updatedUser);
  closeModal();
  showToast("Profile updated ✅");
});

/********************
  TASK CREATE VALIDATION
********************/
function validateTaskForm() {
  let ok = true;

  if (!taskName?.value?.trim()) {
    showError(taskNameError, "⚠ Task name is required");
    ok = false;
  } else hideError(taskNameError);

  const d = Number(taskDuration?.value);
  if (!Number.isFinite(d) || d <= 0) {
    showError(taskDurationError, "⚠ Duration must be a positive number");
    ok = false;
  } else hideError(taskDurationError);

  if (!taskTime?.value?.trim()) {
    showError(taskTimeError, "⚠ Time is required");
    ok = false;
  } else hideError(taskTimeError);

  return ok;
}

/********************
  EDIT TASK VALIDATION
********************/
function validateEditTaskForm() {
  let ok = true;

  if (!editTaskName?.value?.trim()) {
    showError(editTaskNameError, "⚠ Task name is required");
    ok = false;
  } else hideError(editTaskNameError);

  const d = Number(editTaskDuration?.value);
  if (!Number.isFinite(d) || d <= 0) {
    showError(editTaskDurationError, "⚠ Duration must be a positive number");
    ok = false;
  } else hideError(editTaskDurationError);

  if (!editTaskTime?.value?.trim()) {
    showError(editTaskTimeError, "⚠ Time is required");
    ok = false;
  } else hideError(editTaskTimeError);

  return ok;
}

/********************
  CREATE TASK (SUBMIT)
********************/
taskForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validateTaskForm()) return;

  const tasks = getTasks();

  const newTask = {
    id: crypto.randomUUID(),
    name: taskName.value.trim(),
    duration: Number(taskDuration.value),
    time: taskTime.value.trim(),
    completed: false,
  };

  tasks.push(newTask);
  saveTasks(tasks);

  taskForm.reset();
  closeModal();

  renderTasks();
  showToast("Task created ✅");
});

/********************
  EDIT TASK (SUBMIT)
********************/
editTaskForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validateEditTaskForm()) return;

  const tasks = getTasks();

  const updatedTasks = tasks.map((t) =>
    t.id === editingTaskId
      ? {
          ...t,
          name: editTaskName.value.trim(),
          duration: Number(editTaskDuration.value),
          time: editTaskTime.value.trim(),
        }
      : t
  );

  saveTasks(updatedTasks);
  closeModal();
  renderTasks();
  showToast("Task updated ✅");
});

/********************
  TASK OPS
********************/
function toggleTaskCompletion(taskId) {
  const tasks = getTasks();
  const updatedTasks = tasks.map((task) =>
    task.id === taskId ? { ...task, completed: !task.completed } : task
  );
  saveTasks(updatedTasks);
  renderTasks();
}

function deleteTask(taskId) {
  const tasks = getTasks().filter((t) => t.id !== taskId);
  saveTasks(tasks);
  renderTasks();
}

function openEditTaskModal(taskId) {
  const task = getTasks().find((t) => t.id === taskId);
  if (!task) return;
  showEditTaskUIInModal(task);
}

/********************
  RENDER TASKS (Backlog + Completed)
********************/
function renderTasks() {
  const tasks = getTasks();

  if (tasksContainer) tasksContainer.innerHTML = "";
  if (completedTasksContainer) completedTasksContainer.innerHTML = "";

  const backlog = tasks.filter((t) => !t.completed);
  const done = tasks.filter((t) => t.completed);

  backlog.forEach((task) => {
    const el = createTaskComponent(
      task,
      toggleTaskCompletion,
      openEditTaskModal,
      deleteTask
    );
    tasksContainer?.appendChild(el);
  });

  done.forEach((task) => {
    const el = createTaskComponent(
      task,
      toggleTaskCompletion,
      openEditTaskModal,
      deleteTask
    );
    completedTasksContainer?.appendChild(el);
  });
}

/********************
  COMPLETE ALL
********************/
completeAllBtn?.addEventListener("click", () => {
  const tasks = getTasks();
  const updated = tasks.map((t) => ({ ...t, completed: true }));
  saveTasks(updated);
  renderTasks();
  showToast("All tasks completed ✅");
});

/********************
  COMPLETED SECTION TOGGLE
********************/
showCompletedBtn?.addEventListener("click", () => {
  if (!completedBoard) return;
  const visible = completedBoard.style.display === "block";
  completedBoard.style.display = visible ? "none" : "block";
  showCompletedBtn.textContent = visible ? "Show Completed" : "Hide Completed";
});

/********************
  WEATHER: ICON + INIT ON LOAD
********************/
function weatherIcon(main) {
  if (main === "Clear") return "☀";
  if (main === "Clouds") return "☁";
  if (main === "Rain") return "🌧";
  if (main === "Thunderstorm") return "⛈";
  if (main === "Snow") return "❄";
  return "☁";
}

async function fetchWeatherByCoords(lat, lon) {
  const res = await fetch(`/api/weather?lat=${lat}&lon=${lon}`);
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error || "Weather fetch failed");
  return data;
}

async function detectLocationAndFetchWeather() {
  if (!navigator.geolocation) return;

  return new Promise((resolve) => {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const lat = pos.coords.latitude;
          const lon = pos.coords.longitude;

          const data = await fetchWeatherByCoords(lat, lon);
          currentWeather = data;

          // ✅ update UI
          if (weatherTemp) weatherTemp.textContent = `${data.temp}°C`;
          if (weatherCond) weatherCond.textContent = data.condition || "--";
          if (weatherHumidity)
            weatherHumidity.textContent = `Humidity: ${data.humidity ?? "--"}`;

          // ✅ update topbar icon
          if (weatherBtn) weatherBtn.textContent = weatherIcon(data.condition);

          renderSuggestions();
          resolve();
        } catch (e) {
          resolve();
        }
      },
      () => resolve()
    );
  });
}

/********************
  WEATHER MODAL OPEN/CLOSE
********************/
function openWeather() {
  if (weatherOverlay) weatherOverlay.style.display = "grid";
}

function closeWeather() {
  if (weatherOverlay) weatherOverlay.style.display = "none";
}

weatherBtn?.addEventListener("click", () => {
  openWeather();
});

weatherCloseBtn?.addEventListener("click", closeWeather);
weatherOverlay?.addEventListener("click", (e) => {
  if (e.target === weatherOverlay) closeWeather();
});

/********************
  SUGGESTED TASKS (dynamic)
********************/
function buildSuggestions({ weatherMain, moodValue }) {
  const mood = Number(moodValue || 3);

  const indoor = [
    { name: "Read a Book", duration: 20, time: "Anytime" },
    { name: "Meditation", duration: 10, time: "Anytime" },
    { name: "Clean your desk", duration: 15, time: "Anytime" },
  ];

  const outdoor = [
    { name: "Go for a Walk", duration: 20, time: "Anytime" },
    { name: "Stretch outside", duration: 10, time: "Anytime" },
    { name: "Light Jog", duration: 15, time: "Anytime" },
  ];

  const productive = [
    { name: "Deep work sprint", duration: 25, time: "Anytime" },
    { name: "Plan tomorrow", duration: 10, time: "Anytime" },
  ];

  const rainy = weatherMain === "Rain" || weatherMain === "Thunderstorm";
  const base = rainy ? indoor : outdoor;

  if (mood <= 2) return base.slice(0, 2);
  if (mood >= 4) return [...productive, base[0]];
  return base.slice(0, 2);
}

function renderSuggestions() {
  if (!suggestionsContainer) return;

  suggestionsContainer.innerHTML = "";

  const moodValue = getMoodValue("mood"); // ✅ cookie mood
  const weatherMain = currentWeather?.condition || "Clouds";

  const suggested = buildSuggestions({ weatherMain, moodValue });

  suggested.forEach((s) => {
    const el = createSuggestedTaskComponent(s, (task) => {
      const tasks = getTasks();
      tasks.push({
        id: crypto.randomUUID(),
        name: task.name,
        duration: task.duration,
        time: task.time,
        completed: false,
      });
      saveTasks(tasks);
      renderTasks();
      showToast("Added from suggestions ✅");
    });
    suggestionsContainer.appendChild(el);
  });
}

/********************
  EVENTS: AUTH MODAL
********************/
profileBtn?.addEventListener("click", () => {
  const user = getStoredUser();
  if (user) showProfileUIInModal(user);
  else showLoginUIInModal();
});

closeBtn?.addEventListener("click", closeModal);

overlay?.addEventListener("click", (e) => {
  if (e.target === overlay) closeModal();
});

logoutBtn?.addEventListener("click", logoutAndShowLogin);
logoutInsideModalBtn?.addEventListener("click", logoutAndShowLogin);

addTaskBtn?.addEventListener("click", showTaskUIInModal);

cancelTaskBtn?.addEventListener("click", () => {
  taskForm?.reset();
  hideError(taskNameError);
  hideError(taskDurationError);
  hideError(taskTimeError);
  closeModal();
});

cancelEditTaskBtn?.addEventListener("click", () => closeModal());

/********************
  INIT MOOD SELECTOR (cookie + refresh suggestions)
********************/
initMoodSelector({
  moodBtn,
  moodEmoji,
  openModalSection,
  closeModal,
  moodForm,
  moodTitle,
  moodSubtitle,
  moodRange,
  moodLabel,
  saveMoodBtn,
  cancelMoodBtn,
  cookieName: "mood",
  requireLogin: () => {
    if (isLoggedIn() && getStoredUser()) return true;
    showLoginUIInModal();
    return false;
  },
  onMoodChanged: () => renderSuggestions(),
});

/********************
  START APP
********************/
function initPage() {
  const user = getStoredUser();
  if (isLoggedIn() && user) setLoggedInUI(user);
  else setLoggedOutUI();

  renderTasks();
  renderSuggestions();

  // ✅ spec: detect location on load, not on click
  detectLocationAndFetchWeather();
}

// login form wiring (from loginForm.js)
initLoginForm({
  onLoginSuccess: (user) => {
    setLoggedInUI(user);
    showToast("Login successful ✅");
    closeModal();
  },
  showToast,
  closeModal,
});

initPage();