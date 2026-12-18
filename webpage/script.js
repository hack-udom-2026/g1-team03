const list = document.getElementById("homeworkList");
const input = document.getElementById("homeworkInput");
const addBtn = document.getElementById("addBtn");

addBtn.addEventListener("click", () => {
  const value = input.value.trim();
  if (!value) return;

  const item = document.createElement("li");
  item.innerHTML = "<button class=\"tick\">⬜</button> <span>📝</span> <span class=\"text\"></span> <button class=\"delete\">🗑️</button>";
  item.querySelector(".text").textContent = value;
  list.appendChild(item);
  input.value = "";
});

list.addEventListener("click", (event) => {
  const tick = event.target.closest(".tick");
  if (tick) {
    const item = tick.closest("li");
    const done = item.classList.toggle("done");
    tick.textContent = done ? "✅" : "⬜";
    return;
  }

  const del = event.target.closest(".delete");
  if (del) {
    del.closest("li").remove();
    return;
  }

  const text = event.target.closest(".text");
  if (!text) return;

  const input = document.createElement("input");
  input.type = "text";
  input.value = text.textContent;

  const save = document.createElement("button");
  save.textContent = "💾 บันทึก";

  text.replaceWith(input, save);
  input.focus();

  save.addEventListener("click", () => {
    const newText = document.createElement("span");
    newText.className = "text";
    newText.textContent = input.value;
    input.replaceWith(newText);
    save.remove();
  });
});
