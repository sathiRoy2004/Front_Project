
import { useState, useEffect, useMemo } from "react";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";

import "./App.css";

const COLORS = [
  "#6366f1",
  "#14b8a6",
  "#f59e0b",
  "#ec4899",
  "#8b5cf6",
  "#06b6d4",
  "#ef4444",
];

const expenseCategories = [
  "Food",
  "Shopping",
  "Transport",
  "Entertainment",
  "Bills",
  "Health",
  "Education",
  "Other",
];

const incomeCategories = [
  "Salary",
  "Freelance",
  "Business",
  "Investment",
  "Other",
];

const today = new Date().toLocaleDateString("en-CA");

function App() {
  const [transactions, setTransactions] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("expenseTransactions")
      ) || [];
    } catch {
      return [];
    }
  });

  const [type, setType] = useState("expense");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(today);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedMonth, setSelectedMonth] = useState(
    today.slice(0, 7)
  );

  // Save transactions in localStorage
  useEffect(() => {
    localStorage.setItem(
      "expenseTransactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  // Get transactions for the selected month
  const monthlyTransactions = useMemo(() => {
    return transactions.filter(
      (item) => item.date.slice(0, 7) === selectedMonth
    );
  }, [transactions, selectedMonth]);

  // Monthly summary
  const totalIncome = monthlyTransactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const totalExpense = monthlyTransactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const balance = totalIncome - totalExpense;

  // Add new transaction
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !title.trim() ||
      !amount ||
      Number(amount) <= 0 ||
      !date
    ) {
      alert("Please enter valid transaction details.");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      title: title.trim(),
      amount: Number(amount),
      category,
      date,
      type,
    };

    setTransactions((previous) => [
      newTransaction,
      ...previous,
    ]);

    setTitle("");
    setAmount("");
    setDate(today);
    setType("expense");
    setCategory("Food");
  };

  // Delete transaction
  const deleteTransaction = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this transaction?"
    );

    if (confirmDelete) {
      setTransactions((previous) =>
        previous.filter((item) => item.id !== id)
      );
    }
  };

  // Search and category filtering
  const filteredTransactions = monthlyTransactions.filter(
    (item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        filter === "All" || item.category === filter;

      return matchesSearch && matchesCategory;
    }
  );

  // Pie chart: Expenses by category
  const pieData = Object.values(
    monthlyTransactions
      .filter((item) => item.type === "expense")
      .reduce((result, item) => {
        if (!result[item.category]) {
          result[item.category] = {
            name: item.category,
            value: 0,
          };
        }

        result[item.category].value += item.amount;

        return result;
      }, {})
  );

  // Bar chart: Income vs Expense
  const barData = [
    {
      name: "Selected Month",
      Income: totalIncome,
      Expense: totalExpense,
    },
  ];

  // Line chart: Daily expenses
  const daysInMonth = new Date(
    Number(selectedMonth.slice(0, 4)),
    Number(selectedMonth.slice(5, 7)),
    0
  ).getDate();

  const lineData = Array.from(
    { length: daysInMonth },
    (_, index) => {
      const day = String(index + 1).padStart(2, "0");

      const dailyTotal = monthlyTransactions
        .filter(
          (item) =>
            item.type === "expense" &&
            item.date === `${selectedMonth}-${day}`
        )
        .reduce((sum, item) => sum + item.amount, 0);

      return {
        day: index + 1,
        expense: dailyTotal,
      };
    }
  );

  // Export CSV
  const exportCSV = () => {
    if (filteredTransactions.length === 0) {
      alert("No transactions available to export.");
      return;
    }

    const headers = [
      "Title",
      "Type",
      "Amount",
      "Category",
      "Date",
    ];

    const rows = filteredTransactions.map((item) => [
      item.title,
      item.type,
      item.amount,
      item.category,
      item.date,
    ]);

    const csvContent = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row
          .map((value) =>
            `"${String(value).replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob(
      [csvContent],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `expenses-${selectedMonth}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const formatMoney = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(value);

  const categories =
    type === "expense"
      ? expenseCategories
      : incomeCategories;

  return (
    <div className="app">

      {/* Header */}
      <header className="header">
        <div className="brand">
          <div className="brand-icon">₹</div>
          <div>
            <h1>SpendWise</h1>
            <p>Personal Finance Dashboard</p>
          </div>
        </div>

        <div className="header-right">
          <span className="status-dot"></span>
          Your money, your control
        </div>
      </header>

      <main className="container">

        {/* Welcome section */}
        <section className="welcome">
          <div>
            <p className="eyebrow">FINANCIAL OVERVIEW</p>
            <h2>Welcome to your Dashboard 👋</h2>
            <p>
              Track your income, manage expenses and
              understand your spending habits.
            </p>
          </div>

          <div className="month-picker">
            <label htmlFor="month">Select Month</label>
            <input
              id="month"
              type="month"
              value={selectedMonth}
              onChange={(e) =>
                setSelectedMonth(e.target.value)
              }
            />
          </div>
        </section>

        {/* Summary cards */}
        <section className="summary-grid">

          <div className="summary-card balance-card">
            <div className="card-top">
              <span>Total Balance</span>
              <span className="card-icon">💰</span>
            </div>
            <h2>{formatMoney(balance)}</h2>
            <p>Income minus expenses</p>
          </div>

          <div className="summary-card income-card">
            <div className="card-top">
              <span>Total Income</span>
              <span className="card-icon">↗</span>
            </div>
            <h2>{formatMoney(totalIncome)}</h2>
            <p>Money received this month</p>
          </div>

          <div className="summary-card expense-card">
            <div className="card-top">
              <span>Total Expenses</span>
              <span className="card-icon">↘</span>
            </div>
            <h2>{formatMoney(totalExpense)}</h2>
            <p>Money spent this month</p>
          </div>

          <div className="summary-card savings-card">
            <div className="card-top">
              <span>Transactions</span>
              <span className="card-icon">📊</span>
            </div>
            <h2>{monthlyTransactions.length}</h2>
            <p>Recorded this month</p>
          </div>

        </section>

        {/* Transaction form */}
        <section className="panel form-panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">MANAGE MONEY</p>
              <h2>Add New Transaction</h2>
            </div>
            <span className="heading-icon">✦</span>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="type-switch">
              <button
                type="button"
                className={
                  type === "expense"
                    ? "type-btn active-expense"
                    : "type-btn"
                }
                onClick={() => {
                  setType("expense");
                  setCategory("Food");
                }}
              >
                − Add Expense
              </button>

              <button
                type="button"
                className={
                  type === "income"
                    ? "type-btn active-income"
                    : "type-btn"
                }
                onClick={() => {
                  setType("income");
                  setCategory("Salary");
                }}
              >
                + Add Income
              </button>
            </div>

            <div className="form-grid">

              <div className="field">
                <label>Transaction Title</label>
                <input
                  type="text"
                  placeholder="e.g. Grocery shopping"
                  value={title}
                  onChange={(e) =>
                    setTitle(e.target.value)
                  }
                  required
                />
              </div>

              <div className="field">
                <label>Amount (₹)</label>
                <input
                  type="number"
                  placeholder="Enter amount"
                  min="0.01"
                  step="0.01"
                  value={amount}
                  onChange={(e) =>
                    setAmount(e.target.value)
                  }
                  required
                />
              </div>

              <div className="field">
                <label>Category</label>
                <select
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value)
                  }
                >
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label>Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) =>
                    setDate(e.target.value)
                  }
                  required
                />
              </div>

            </div>

            <button type="submit" className="add-btn">
              + Add Transaction
            </button>

          </form>
        </section>

        {/* Charts */}
        <section className="charts-grid">

          {/* Pie Chart */}
          <div className="panel chart-panel">
            <div className="section-heading">
              <div>
                <h2>Expenses by Category</h2>
                <p>Where your money goes</p>
              </div>
            </div>

            <div className="chart-container">
              {pieData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="45%"
                      outerRadius={100}
                      innerRadius={55}
                      paddingAngle={3}
                    >
                      {pieData.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>

                    <Tooltip
                      formatter={(value) => formatMoney(value)}
                    />
                    <Legend verticalAlign="bottom" />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="empty-chart">
                  <span>🥧</span>
                  <p>No expense data available</p>
                </div>
              )}
            </div>
          </div>

          {/* Bar Chart */}
          <div className="panel chart-panel">
            <div className="section-heading">
              <div>
                <h2>Income vs Expense</h2>
                <p>Monthly financial comparison</p>
              </div>
            </div>

            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={barData}
                  margin={{ top: 15, right: 10, left: 5, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip
                    formatter={(value) => formatMoney(value)}
                  />
                  <Legend />
                  <Bar
                    dataKey="Income"
                    fill="#14b8a6"
                    radius={[7, 7, 0, 0]}
                  />
                  <Bar
                    dataKey="Expense"
                    fill="#f97316"
                    radius={[7, 7, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Line Chart */}
          <div className="panel chart-panel line-panel">
            <div className="section-heading">
              <div>
                <h2>Daily Expense Trend</h2>
                <p>Daily spending throughout the month</p>
              </div>
            </div>

            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={lineData}
                  margin={{ top: 15, right: 15, left: 5, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="day"
                    tick={{ fontSize: 11 }}
                  />
                  <YAxis />
                  <Tooltip
                    formatter={(value) => formatMoney(value)}
                    labelFormatter={(label) => `Day ${label}`}
                  />
                  <Line
                    type="monotone"
                    dataKey="expense"
                    name="Daily Expense"
                    stroke="#6366f1"
                    strokeWidth={3}
                    dot={{ r: 3 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

        </section>

        {/* Transaction history */}
        <section className="panel history-panel">

          <div className="section-heading history-heading">
            <div>
              <p className="eyebrow">YOUR RECORDS</p>
              <h2>Transaction History</h2>
              <p>Manage and review your transactions</p>
            </div>

            <button
              className="export-btn"
              onClick={exportCSV}
            >
              ↓ Export CSV
            </button>
          </div>

          {/* Search and Filter */}
          <div className="filter-row">

            <input
              type="search"
              placeholder="🔍 Search transactions..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="search-input"
            />

            <select
              value={filter}
              onChange={(e) =>
                setFilter(e.target.value)
              }
              className="filter-select"
            >
              <option value="All">All Categories</option>
              {[...expenseCategories, ...incomeCategories]
                .filter(
                  (item, index, arr) =>
                    arr.indexOf(item) === index
                )
                .map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
            </select>

          </div>

          {/* Transactions table */}
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Transaction</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredTransactions.length > 0 ? (
                  filteredTransactions.map((item) => (
                    <tr key={item.id}>
                      <td className="transaction-name">
                        {item.title}
                      </td>

                      <td>
                        <span className="category-tag">
                          {item.category}
                        </span>
                      </td>

                      <td>{item.date}</td>

                      <td>
                        <span
                          className={
                            item.type === "income"
                              ? "income-label"
                              : "expense-label"
                          }
                        >
                          {item.type}
                        </span>
                      </td>

                      <td
                        className={
                          item.type === "income"
                            ? "amount-income"
                            : "amount-expense"
                        }
                      >
                        {item.type === "income" ? "+" : "-"}
                        {formatMoney(item.amount)}
                      </td>

                      <td>
                        <button
                          className="delete-btn"
                          onClick={() =>
                            deleteTransaction(item.id)
                          }
                          title="Delete transaction"
                        >
                          🗑
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="empty-row">
                      No transactions found. Add a transaction
                      to get started!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </section>

        {/* Footer */}
        <footer>
          <p>
            SpendWise © 2026 | Manage your money wisely.
          </p>
          <p>Built with React + Vite + Recharts</p>
        </footer>

      </main>
    </div>
  );
}

export default App;
