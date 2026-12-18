const list = document.getElementById("homeworkList");
const input = document.getElementById("homeworkInput");
const addBtn = document.getElementById("addBtn");

let items = [];

const icons = {
  คณิต: "📐",
  ภาษาไทย: "📖",
  วิทย: "🔬",
  ประวัติ: "📜",
  อังกฤษ: "🔤",
  สังคม: "🌏",
  พลศึกษา: "🏃",
  ศิลปะ: "🎨",
  ดนตรี: "🎵",
};

function iconFor(title) {
  for (const [name, icon] of Object.entries(icons)) {
    if (title.includes(name)) return icon;
  }
  return "📝";
}

async function load() {
  const res = await fetch("/api/items");
  items = await res.json();
  render();
}

function render() {
  list.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.dataset.id = item.id;
    if (item.done) li.classList.add("done");

    const tick = document.createElement("button");
    tick.className = "tick";
    tick.textContent = item.done ? "✅" : "⬜";

    const icon = document.createElement("span");
    icon.className = "icon";
    icon.textContent = iconFor(item.title);

    const text = document.createElement("span");
    text.className = "text";
    text.textContent = item.title;

    const del = document.createElement("button");
    del.className = "delete";
    del.textContent = "🗑️";

    li.append(tick, icon, text, del);
    list.appendChild(li);
  });
}

addBtn.addEventListener("click", async () => {
  const title = input.value.trim();
  if (!title) return;

  const res = await fetch("/api/items", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  const item = await res.json();
  items.push(item);
  render();
  input.value = "";
});

list.addEventListener("click", async (event) => {
  const li = event.target.closest("li");
  if (!li) return;
  const id = li.dataset.id;

  if (event.target.closest(".tick")) {
    const done = !li.classList.contains("done");
    const res = await fetch(`/api/items/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ done }),
    });
    const item = await res.json();
    items[items.findIndex((i) => i.id === item.id)] = item;
    render();
    return;
  }

  if (event.target.closest(".delete")) {
    await fetch(`/api/items/${id}`, { method: "DELETE" });
    await load();
    return;
  }

  const text = event.target.closest(".text");
  if (!text) return;

  const edit = document.createElement("input");
  edit.type = "text";
  edit.value = text.textContent;

  const save = document.createElement("button");
  save.className = "save";
  save.textContent = "💾 บันทึก";

  text.replaceWith(edit, save);
  edit.focus();

  save.addEventListener("click", async () => {
    const res = await fetch(`/api/items/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: edit.value.trim() }),
    });
    const item = await res.json();
    items[items.findIndex((i) => i.id === item.id)] = item;
    render();
  });
});

load();
