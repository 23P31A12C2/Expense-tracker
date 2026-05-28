// GET HTML ELEMENTS
const form = document.getElementById("expense-form");

const titleInput = document.getElementById("title");

const amountInput = document.getElementById("amount");

const categoryInput = document.getElementById("category");

const expenseList = document.getElementById("expense-list");

const totalElement = document.getElementById("total");


// LOAD DATA FROM LOCAL STORAGE
let expenses =
  JSON.parse(localStorage.getItem("expenses")) || [];


// FORM SUBMIT EVENT
form.addEventListener("submit", function (e) {

  // STOP PAGE REFRESH
  e.preventDefault();

  // CREATE EXPENSE OBJECT
  const expense = {

    title: titleInput.value,

    amount: Number(amountInput.value),

    category: categoryInput.value
  };

  // ADD TO ARRAY
  expenses.push(expense);

  // SAVE & DISPLAY
  displayExpenses();

  // CLEAR INPUTS
  titleInput.value = "";

  amountInput.value = "";
});


// DISPLAY FUNCTION
function displayExpenses() {

  // CLEAR OLD LIST
  expenseList.innerHTML = "";

  let total = 0;

  // LOOP THROUGH EXPENSES
  expenses.forEach(function (expense, index) {

    // ADD TOTAL
    total += expense.amount;

    // CREATE DIV
    const div = document.createElement("div");

    div.classList.add("expense-item");

    // ADD HTML
    div.innerHTML = `
      <div>
        <strong>${expense.title}</strong>
        <br>
        ${expense.category} - ₹${expense.amount}
      </div>

      <button
        class="delete-btn"
        onclick="deleteExpense(${index})"
      >
        Delete
      </button>
    `;

    // APPEND TO PAGE
    expenseList.appendChild(div);
  });

  // UPDATE TOTAL
  totalElement.innerText = total;

  // SAVE TO LOCAL STORAGE
  localStorage.setItem(
    "expenses",
    JSON.stringify(expenses)
  );
}


// DELETE FUNCTION
function deleteExpense(index) {

  // REMOVE ITEM
  expenses.splice(index, 1);

  // UPDATE UI
  displayExpenses();
}


// INITIAL DISPLAY
displayExpenses();0