<<<<<<< HEAD
// JavaScript: สิ่งที่เกิดขึ้นตอนกด
=======
const list = document.getElementById("homeworkList");

list.addEventListener("click", (event) => {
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
>>>>>>> c9a2b4d (แก้ไข)
