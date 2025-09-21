const API_URL = "http://localhost:5000/expenses";

async function loadExpenses() {
  const response = await fetch(API_URL);
  const expenses = await response.json();

  let listOutput = "";
  let categories = {};

  expenses.forEach(e => {
    listOutput += `${e.date} | ${e.category} | $${e.amount}\n`;
    if (!categories[e.category]) categories[e.category] = 0;
    categories[e.category] += e.amount;
  });

  document.getElementById("list").textContent = listOutput;

  // Chart
  let ctx = document.getElementById("expenseChart").getContext("2d");
  new Chart(ctx, {
    type: "pie",
    data: {
      labels: Object.keys(categories),
      datasets: [{
        label: "Expenses",
        data: Object.values(categories),
        backgroundColor: ["#ff6384", "#36a2eb", "#ffce56", "#4caf50", "#ff9800"]
      }]
    }
  });
}

async function addExpense() {
  const date = document.getElementById("date").value;
  const category = document.getElementById("category").value;
  const amount = parseFloat(document.getElementById("amount").value);

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ date, category, amount })
  });

  loadExpenses();
}

loadExpenses();
