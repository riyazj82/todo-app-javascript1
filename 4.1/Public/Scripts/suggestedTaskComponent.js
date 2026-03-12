// public/Scripts/suggestedTaskComponent.js

function iconForWeather(condition) {
  const c = (condition || "").toLowerCase();
  if (c.includes("cloud")) return "☁";
  if (c.includes("rain")) return "🌧";
  if (c.includes("clear") || c.includes("sun")) return "☀";
  return "☁";
}

function iconForMood(mood) {
  const m = (mood || "").toLowerCase();
  if (m.includes("sad")) return "😔";
  if (m.includes("lazy")) return "😪";
  if (m.includes("focused")) return "🎯";
  return "🙂";
}

export function createSuggestedTaskComponent(task, onAccept) {
  const card = document.createElement("article");
  card.className = "suggest";

  const left = document.createElement("div");

  const title = document.createElement("div");
  title.className = "task-name";
  title.textContent = task.name;

  const mins = document.createElement("div");
  mins.className = "task-mins";
  mins.textContent = `${task.duration} mins`;

  const time = document.createElement("div");
  time.className = "task-time";
  time.textContent = task.time;

  left.appendChild(title);
  left.appendChild(mins);
  left.appendChild(time);

  const right = document.createElement("div");
  right.style.display = "grid";
  right.style.justifyItems = "end";
  right.style.gap = "10px";

  const icon = document.createElement("div");
  icon.style.fontSize = "40px";

  icon.textContent =
    task.type === "weather"
      ? iconForWeather(task.value)
      : iconForMood(task.value);

  const based = document.createElement("div");
  based.style.fontWeight = "800";
  based.style.color = "var(--green)";
  based.textContent =
    task.type === "weather"
      ? `Weather - ${task.value}`
      : "Mood";

  const acceptBtn = document.createElement("button");
  acceptBtn.className = "check";
  acceptBtn.type = "button";

  acceptBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    onAccept(task);
  });

  right.appendChild(icon);
  right.appendChild(based);
  right.appendChild(acceptBtn);

  card.appendChild(left);
  card.appendChild(right);

  return card;
}
