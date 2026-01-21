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

  //Create edit li button
  const editButton = document.createElement("button");
  editButton.textContent = "Edit";
  //Edit Button Behaviour
  editButton.addEventListener("click", function (){
    console.log("this button will create a pop out to edit the text of its list item")
  })

  //Create delete li button
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  // Delete Button Behaviour
  deleteButton.addEventListener("click", function (){
    console.log("this button will delete its li element")
  })

  // Place the input text and the buttons inside the newListItem
  newListItem.appendChild(deleteButton);
  newListItem.appendChild(editButton);
  newListItem.appendChild(textSpan);

  // Append new list item to uList
  uList.appendChild(newListItem);
})


