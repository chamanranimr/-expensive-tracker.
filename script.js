let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function addExpense() {
    const name = document.getElementById("expenseName").value;
    const amount = document.getElementById("amount").value;
    const date = document.getElementById("date").value;
    const category = document.getElementById("category").value;

    if (name === "" || amount === "" || date === "" || category === "") {
        alert("Please fill all the fields!");
        return;
    }

    const expense = {
        name: name,
        amount: Number(amount),
        date: date,
        category: category
    };

    expenses.push(expense);

    saveExpenses();
    displayExpenses();
    clearForm();
}

function displayExpenses(expenseArray = expenses) {

    const expenseList = document.getElementById("expenseList");
    const total = document.getElementById("total");

    expenseList.innerHTML = "";

    let totalAmount = 0;

    expenseArray.forEach((expense) => {

        const originalIndex = expenses.indexOf(expense);

        totalAmount += expense.amount;

        const li = document.createElement("li");

        li.innerHTML = `
            <span>
                <strong>${expense.name}</strong><br>
                ₹${expense.amount} | ${expense.category} | ${expense.date}
            </span>

            <span>
                <button onclick="editExpense(${originalIndex})">
                    Edit
                </button>

                <button onclick="deleteExpense(${originalIndex})">
                    Delete
                </button>
            </span>
        `;

        expenseList.appendChild(li);
    });

    total.innerText = "₹" + totalAmount;
}

function editExpense(index) {

    const expense = expenses[index];

    document.getElementById("expenseName").value = expense.name;
    document.getElementById("amount").value = expense.amount;
    document.getElementById("date").value = expense.date;
    document.getElementById("category").value = expense.category;

    expenses.splice(index, 1);

    saveExpenses();
    displayExpenses();

    alert("Edit the details and click Add Expense to save.");
}

function deleteExpense(index) {

    expenses.splice(index, 1);

    saveExpenses();
    displayExpenses();
}

function clearForm() {

    document.getElementById("expenseName").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("date").value = "";
    document.getElementById("category").value = "";
}

function saveExpenses() {

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );
}

function filterExpenses() {

    const searchText =
        document.getElementById("search").value.toLowerCase();

    const selectedCategory =
        document.getElementById("filterCategory").value;

    const filteredExpenses = expenses.filter((expense) => {

        const matchesSearch =
            expense.name.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            expense.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayExpenses(filteredExpenses);
}

displayExpenses();