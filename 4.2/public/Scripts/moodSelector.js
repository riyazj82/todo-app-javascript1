function setCookie(name, value, days = 1) {
  const d = new Date();
  d.setTime(d.getTime() + days * 86400000);
  document.cookie = `${name}=${value}; expires=${d.toUTCString()}; path=/`;
}

function getCookie(name) {
  return document.cookie
    .split("; ")
    .find(row => row.startsWith(name + "="))
    ?.split("=")[1];
}

export function getMood() {
  return getCookie("mood") || "3";
}

export function initMoodSelector(elements) {
  const saved = getMood();
  elements.moodRange.value = saved;
  elements.moodEmoji.textContent = moodToEmoji(saved);

  elements.moodBtn.addEventListener("click", () => {
    elements.openModal();
  });

  elements.saveMoodBtn.addEventListener("click", () => {
    setCookie("mood", elements.moodRange.value, 1);
    elements.moodEmoji.textContent = moodToEmoji(elements.moodRange.value);
    elements.closeModal();
  });
}

function moodToEmoji(v) {
  if (v == 1) return "😞";
  if (v == 2) return "😕";
  if (v == 3) return "😐";
  if (v == 4) return "🙂";
  return "😄";
}