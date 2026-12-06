
import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";

export default function OrdersTable({ orders }) {
  return (
    <div className="orders-card">
      <div className="chart-heading">
        <div>
          <h3>Recent Orders</h3>
          <p>Latest customer transactions</p>
        </div>
        <span className="chart-label">
          {orders.length} Orders
        </span>
      </div>

      <TableContainer component={Paper} elevation={0}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Order ID</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Product</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Amount</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {orders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  No orders found.
                </TableCell>
              </TableRow>
            ) : (
              orders.map((order) => (
                <TableRow key={order.id} hover>
                  <TableCell>
                    <strong>{order.id}</strong>
                  </TableCell>

                  <TableCell>
                    <div className="customer-cell">
                      <strong>{order.customer}</strong>
                      <small>{order.email}</small>
                    </div>
                  </TableCell>

                  <TableCell>{order.product}</TableCell>

                  <TableCell>{order.date}</TableCell>

                  <TableCell>
                    <strong>
                      ₹{order.amount.toLocaleString("en-IN")}
                    </strong>
                  </TableCell>

                  <TableCell>
                    <span
                      className={`status-badge ${order.status.toLowerCase()}`}
                    >
                      {order.status}
                    </span>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
