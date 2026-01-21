// Input field
const inputField = document.getElementById("input-field");
// Unordered list element
const uList = document.getElementById("list");
// "Agregar Tarea" Button element
const agregarButton = document.getElementById("agregar-button");

//*******
// Create and add elements too uList
//*******

// Keep count of unordered list items. Will serve as an id of sorts.
let itemCounter = 0;

// "Agregar Tarea" function
agregarButton.addEventListener("click", function () {

  // Every time this button is pressed a new item is created.
  itemCounter++;

  // Create li element
  const newListItem = document.createElement("li");

  //Assign text from inputField to the new list item
  //console.log(inputField.value);
  newListItem.textContent = itemCounter + ' ' + inputField.value; 

  // Append new list item to uList
  uList.appendChild(newListItem);
})


