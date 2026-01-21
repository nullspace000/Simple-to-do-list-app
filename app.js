// Input field
const inputField = document.getElementById("input-field");
// Unordered list element
const uList = document.getElementById("list");
// "Agregar Tarea" Button element
const addButton = document.getElementById("add-button");

// ==========================
// LOCAL STORAGE FUNCTIONS
// ==========================

// Save all list items to localStorage
function saveList() {
  const items = [];
  const spans = uList.querySelectorAll("li span");

  spans.forEach(span => {
    items.push(span.textContent);
  });

  localStorage.setItem("todoList", JSON.stringify(items));
}

// Load list from localStorage
function loadList() {
  const saved = localStorage.getItem("todoList");
  if (!saved) return;

  const items = JSON.parse(saved);
  items.forEach(text => addListItem(text));
}

// ==========================
// LIST ITEM CREATION
// ==========================

function addListItem(text) {
  if (text.trim() === "") return;

  // Create li element
  const newListItem = document.createElement("li");

  // Create span for the input text
  const textSpan = document.createElement("span");
  textSpan.textContent = text;

  // Create Edit button
  const editButton = document.createElement("button");
  editButton.textContent = "Edit";

  editButton.addEventListener("click", function () {
    if (editButton.textContent === "Save") {
      textSpan.textContent = inputField.value;
      inputField.value = "";
      editButton.textContent = "Edit";
      saveList();
      return;
    }

    inputField.value = textSpan.textContent;
    editButton.textContent = "Save";
  });

  // Create Delete button
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";

  deleteButton.addEventListener("click", function () {
    newListItem.remove();
    saveList();
  });

  // Assemble li
  newListItem.append(deleteButton, editButton, textSpan);
  uList.appendChild(newListItem);

  saveList();
}

// ==========================
// ADD BUTTON
// ==========================

addButton.addEventListener("click", function () {
  addListItem(inputField.value);
  inputField.value = "";
});

// ==========================
// INITIAL LOAD
// ==========================

loadList();

