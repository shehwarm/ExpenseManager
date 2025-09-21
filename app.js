const express = require("express");
const fs = require("fs");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(express.json());
app.use(cors());

const FILE = path.join(__dirname, "expenses.json");

// Load expenses
function loadExpenses() {
  if (!fs.existsSync(FILE)) return [];
  const data = fs.readFileSync(FILE, "utf-8");
  return JSON.parse(data || "[]");
}

// Save expenses
function saveExpenses(expenses) {
  fs.writeFileSync(FILE, JSON.stringify(expenses, null, 2));
}

// Routes
app.get("/expenses", (req, res) => {
  res.json(loadExpenses());
});

app.post("/expenses", (req, res) => {
  const expenses = loadExpenses();
  const newExpense = {
    id: Date.now(),
    date: req.body.date,
    category: req.body.category,
    amount: req.body.amount,
  };
  expenses.push(newExpense);
  saveExpenses(expenses);
  res.status(201).json(newExpense);
});

// Start server
app.listen(5000, () => {
  console.log(" Backend running on http://localhost:5000");
});
