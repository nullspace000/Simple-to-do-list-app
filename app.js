// Input field
const inputField = document.getElementById("input-field");
// Unordered list element
const uList = document.getElementById("list");
// "Agregar Tarea" Button element
const addButton = document.getElementById("add-button");

//*******
// Create and add elements too uList
//*******

// "Agregar Tarea" function
addButton.addEventListener("click", function (itemCounter) {
  // Create li element
  const newListItem = document.createElement("li");

  // Create span for the input text
  const textSpan = document.createElement("span");
  textSpan.textContent = inputField.value;

  //Assign text from inputField to the new list item
  //newListItem.textContent = itemCounter + ' ' + inputField.value; 

  //Create Edit li button
  const editButton = document.createElement("button");
  editButton.textContent = "Edit";
  //Edit Button Behaviour
  editButton.addEventListener("click", function (){
    console.log("this button will create a pop out to edit the text of its list item")
    // If we're currntly toDateString();
    if (editButton.textContent === "Save") {
    textSpan.textContent = inputField.value;
    inputField.value = "";
    editButton.textContent = "Edit";
    return;
  }

  // Start editing
  inputField.value = textSpan.textContent;
  editButton.textContent = "Save"; 
  })

  //Create Delete li button
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  // Delete Button Behaviour
  deleteButton.addEventListener("click", function (){
    const listItem = deleteButton.parentElement;
    listItem.remove();
  })

  // Place the input text and the buttons inside the newListItem
  newListItem.appendChild(deleteButton);
  newListItem.appendChild(editButton);
  newListItem.appendChild(textSpan);

  // Append new list item to uList
  uList.appendChild(newListItem);
})


