// ===========================
//  Part 1: JavaScript Basics
// ===========================

// Variable declaration, conditional, and DOM interaction
function checkAge() {
  let age = document.getElementById("ageInput").value;

  if (age >= 18) {
    document.getElementById("output").textContent = "✅ You are an adult.";
  } else if (age > 0) {
    document.getElementById("output").textContent = "👶 You are a minor.";
  } else {
    document.getElementById("output").textContent = "❌ Please enter a valid age.";
  }
}

// ===========================
//  Part 2: Functions
// ===========================

// Function to calculate total
function calculateTotal(price, quantity) {
  return price * quantity;
}

function showTotal() {
  let total = calculateTotal(10, 3); // Example: price=10, qty=3
  document.getElementById("output").textContent = "💰 Total = $" + total;
}

// Another function: format string
function greetUser(name) {
  return "Hello, " + name + "!";
}

// ===========================
//  Part 3: Loops
// ===========================

// Countdown using a for loop
function countdown() {
  let list = document.getElementById("countdownList");
  list.innerHTML = ""; // Clear previous items

  for (let i = 5; i >= 1; i--) {
    let li = document.createElement("li");
    li.textContent = i;
    list.appendChild(li);
  }
}

// Loop through an array of names
function listNames() {
  let names = ["Alice", "Bob", "Charlie", "Diana"];
  let list = document.getElementById("nameList");
  list.innerHTML = "";

  names.forEach(function(name) {
    let li = document.createElement("li");
    li.textContent = greetUser(name);
    list.appendChild(li);
  });
}

// ===========================
//  Part 4: DOM Manipulation
// ===========================

// Toggle visibility of text
function toggleMessage() {
  let text = document.getElementById("toggleText");
  if (text.style.display === "none") {
    text.style.display = "block";
  } else {
    text.style.display = "none";
  }
}

// Add new item dynamically
function addNewItem() {
  let list = document.getElementById("dynamicList");
  let li = document.createElement("li");
  li.textContent = "New Item " + (list.children.length + 1);
  list.appendChild(li);
}
