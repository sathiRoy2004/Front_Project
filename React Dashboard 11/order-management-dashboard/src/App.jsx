
import React, { useMemo, useState } from "react";

import {
  Box,
  Button,
  TextField,
  MenuItem,
  InputAdornment,
} from "@mui/material";

import {
  AttachMoney,
  ShoppingCart,
  Inventory,
  People,
  Search,
  Notifications,
  Refresh,
} from "@mui/icons-material";

import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import { RevenueChart, StatusChart } from "./components/Charts";
import OrdersTable from "./components/OrdersTable";

import ordersData from "./data/orders";

function App() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [search, setSearch] = useState("");

  // Filter orders based on user selection
  const filteredOrders = useMemo(() => {
    return ordersData.filter((order) => {
      const matchesStart =
        !startDate || order.date >= startDate;

      const matchesEnd =
        !endDate || order.date <= endDate;

      const matchesCategory =
        category === "All" || order.category === category;

      const matchesStatus =
        status === "All" || order.status === status;

      const matchesSearch =
        order.customer.toLowerCase().includes(search.toLowerCase()) ||
        order.id.toLowerCase().includes(search.toLowerCase()) ||
        order.product.toLowerCase().includes(search.toLowerCase());

      return (
        matchesStart &&
        matchesEnd &&
        matchesCategory &&
        matchesStatus &&
        matchesSearch
      );
    });
  }, [startDate, endDate, category, status, search]);

  // Cancelled orders are excluded from revenue and sales.
  const validOrders = filteredOrders.filter(
    (order) => order.status !== "Cancelled"
  );

  const revenue = validOrders.reduce(
    (total, order) => total + order.amount,
    0
  );

  const sales = validOrders.reduce(
    (total, order) => total + order.quantity,
    0
  );

  const totalOrders = filteredOrders.length;

  const customers = new Set(
    filteredOrders.map((order) => order.customer)
  ).size;

  // Revenue and sales chart data
  const chartData = useMemo(() => {
    const grouped = {};

    validOrders.forEach((order) => {
      if (!grouped[order.date]) {
        grouped[order.date] = {
          date: order.date.slice(5),
          revenue: 0,
          sales: 0,
        };
      }

      grouped[order.date].revenue += order.amount;
      grouped[order.date].sales += order.quantity;
    });

    return Object.keys(grouped)
      .sort()
      .map((date) => grouped[date]);
  }, [validOrders]);

  // Order status pie chart data
  const statusData = [
    "Completed",
    "Processing",
    "Pending",
    "Cancelled",
  ].map((name) => ({
    name,
    value: filteredOrders.filter(
      (order) => order.status === name
    ).length,
  }));

  // Reset all filters
  const resetFilters = () => {
    setStartDate("");
    setEndDate("");
    setCategory("All");
    setStatus("All");
    setSearch("");
  };

  const formatCurrency = (value) =>
    "₹" + value.toLocaleString("en-IN");

  return (
    <div className="dashboard-layout">

      <Sidebar />

      <main className="main-content">

        {/* Header */}
        <header className="top-header">
          <div>
            <h1>Dashboard Overview</h1>
            <p>Welcome back! Here's what's happening with your store.</p>
          </div>

          <div className="header-actions">
            <button className="notification-button">
              <Notifications />
              <span></span>
            </button>

            <div className="header-avatar">AD</div>
          </div>
        </header>

        {/* Search */}
        <div className="welcome-banner">
          <div>
            <span className="banner-label">BUSINESS ANALYTICS</span>
            <h2>Manage your orders smarter.</h2>
            <p>
              Track your revenue, sales and customers
              from one place.
            </p>
          </div>

          <div className="banner-decoration">
            <ShoppingCart />
          </div>
        </div>

        {/* Filters */}
        <section className="filter-section">

          <div className="filter-title">
            <div>
              <h3>Filters</h3>
              <p>Customize your dashboard view</p>
            </div>

            <Button
              startIcon={<Refresh />}
              onClick={resetFilters}
              className="reset-button"
            >
              Reset
            </Button>
          </div>

          <div className="filters">

            <TextField
              label="Start Date"
              type="date"
              size="small"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
            />

            <TextField
              label="End Date"
              type="date"
              size="small"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
            />

            <TextField
              select
              label="Category"
              size="small"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <MenuItem value="All">All Categories</MenuItem>
              <MenuItem value="Electronics">Electronics</MenuItem>
              <MenuItem value="Fashion">Fashion</MenuItem>
              <MenuItem value="Home">Home</MenuItem>
              <MenuItem value="Beauty">Beauty</MenuItem>
            </TextField>

            <TextField
              select
              label="Order Status"
              size="small"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <MenuItem value="All">All Statuses</MenuItem>
              <MenuItem value="Completed">Completed</MenuItem>
              <MenuItem value="Processing">Processing</MenuItem>
              <MenuItem value="Pending">Pending</MenuItem>
              <MenuItem value="Cancelled">Cancelled</MenuItem>
            </TextField>

            <TextField
              size="small"
              placeholder="Search orders..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search fontSize="small" />
                  </InputAdornment>
                ),
              }}
            />

          </div>
        </section>

        {/* Statistics Widgets */}
        <section className="stats-grid">

          <StatCard
            title="Total Revenue"
            value={formatCurrency(revenue)}
            icon={<AttachMoney />}
            color="#7257E8"
            growth="Live"
            subtitle="Filtered revenue"
          />

          <StatCard
            title="Total Sales"
            value={sales.toLocaleString("en-IN")}
            icon={<ShoppingCart />}
            color="#16A88A"
            growth="Live"
            subtitle="Units sold"
          />

          <StatCard
            title="Total Orders"
            value={totalOrders.toLocaleString("en-IN")}
            icon={<Inventory />}
            color="#F2A93B"
            growth="Live"
            subtitle="All order statuses"
          />

          <StatCard
            title="Total Customers"
            value={customers.toLocaleString("en-IN")}
            icon={<People />}
            color="#E46B8A"
            growth="Live"
            subtitle="Unique customers"
          />

        </section>

        {/* Charts */}
        <section className="charts-grid">

          <RevenueChart data={chartData} />

          <StatusChart data={statusData} />

        </section>

        {/* Orders Table */}
        <OrdersTable
          orders={[...filteredOrders].sort((a, b) =>
            b.date.localeCompare(a.date)
          )}
        />

        <footer className="footer">
          © 2026 Orderly Dashboard. All rights reserved.
        </footer>

      </main>
    </div>
  );
}

export default App;
