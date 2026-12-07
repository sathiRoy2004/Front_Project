import React, { useMemo } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Chip,
  LinearProgress,
  useTheme,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import RecentOrders from './RecentOrders';

const SectionViews = ({ section, orders, onSelectOrder, onFilterCategory }) => {
  const theme = useTheme();

  const customerRows = useMemo(() => {
    const map = {};
    orders.forEach((o) => {
      if (!map[o.customer]) {
        map[o.customer] = {
          name: o.customer,
          orders: 0,
          spent: 0,
          units: 0,
          lastDate: o.date,
          device: o.device,
        };
      }
      map[o.customer].orders += 1;
      map[o.customer].spent += o.amount;
      map[o.customer].units += o.quantity;
      if (o.date > map[o.customer].lastDate) {
        map[o.customer].lastDate = o.date;
      }
    });
    return Object.values(map).sort((a, b) => b.spent - a.spent);
  }, [orders]);

  const productRows = useMemo(() => {
    const map = {};
    orders.forEach((o) => {
      if (!map[o.product]) {
        map[o.product] = {
          product: o.product,
          category: o.category,
          units: 0,
          revenue: 0,
          orders: 0,
        };
      }
      map[o.product].units += o.quantity;
      map[o.product].revenue += o.amount;
      map[o.product].orders += 1;
    });
    return Object.values(map).sort((a, b) => b.revenue - a.revenue);
  }, [orders]);

  const categoryBreakdown = useMemo(() => {
    const map = {};
    orders.forEach((o) => {
      if (!map[o.category]) {
        map[o.category] = { category: o.category, Revenue: 0, Orders: 0 };
      }
      map[o.category].Revenue += o.amount;
      map[o.category].Orders += 1;
    });
    return Object.values(map).sort((a, b) => b.Revenue - a.Revenue);
  }, [orders]);

  const deviceBreakdown = useMemo(() => {
    const total = orders.reduce((s, o) => s + o.amount, 0) || 1;
    const map = { Mobile: 0, PC: 0, Tablet: 0 };
    orders.forEach((o) => {
      map[o.device] = (map[o.device] || 0) + o.amount;
    });
    return [
      { label: 'Mobile', value: map.Mobile, share: Math.round((map.Mobile / total) * 100) },
      { label: 'Desktop', value: map.PC, share: Math.round((map.PC / total) * 100) },
      { label: 'Tablet', value: map.Tablet, share: Math.round((map.Tablet / total) * 100) },
    ];
  }, [orders]);

  if (section === 'orders') {
    return (
      <RecentOrders
        orders={orders}
        onSelectOrder={onSelectOrder}
        title={`All Matching Orders (${orders.length})`}
        subtitle="Full transaction ledger — click any row to inspect details"
      />
    );
  }

  if (section === 'customers') {
    return (
      <Card>
        <CardContent sx={{ p: { xs: 2.25, sm: 3 } }}>
          <Box sx={{ mb: 2.5 }}>
            <Typography variant="h6">Customer Directory ({customerRows.length})</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Ranked by total revenue across active filters
            </Typography>
          </Box>
          <TableContainer
            sx={{
              borderRadius: '16px',
              border: '1px solid rgba(15, 23, 42, 0.06)',
              background: 'rgba(255, 255, 255, 0.36)',
            }}
          >
            <Table sx={{ minWidth: 620 }}>
              <TableHead>
                <TableRow>
                  <TableCell>Customer</TableCell>
                  <TableCell>Primary Channel</TableCell>
                  <TableCell>Last Order</TableCell>
                  <TableCell align="right">Units</TableCell>
                  <TableCell align="right">Total Spend</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {customerRows.map((c) => (
                  <TableRow key={c.name}>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                        <Avatar
                          sx={{
                            width: 30,
                            height: 30,
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            bgcolor: alpha(theme.palette.primary.main, 0.1),
                            color: theme.palette.primary.main,
                          }}
                        >
                          {c.name
                            .split(' ')
                            .map((p) => p[0])
                            .join('')
                            .slice(0, 2)}
                        </Avatar>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {c.name}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ color: 'text.secondary' }}>
                      {c.device === 'PC' ? 'Desktop' : c.device}
                    </TableCell>
                    <TableCell className="tabular-nums" sx={{ color: 'text.secondary' }}>
                      {new Date(`${c.lastDate}T00:00:00`).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </TableCell>
                    <TableCell align="right" className="tabular-nums">
                      {c.units}
                    </TableCell>
                    <TableCell align="right" className="tabular-nums" sx={{ fontWeight: 700 }}>
                      ${c.spent.toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    );
  }

  if (section === 'products') {
    const maxRevenue = productRows[0]?.revenue || 1;
    return (
      <Card>
        <CardContent sx={{ p: { xs: 2.25, sm: 3 } }}>
          <Box sx={{ mb: 2.5 }}>
            <Typography variant="h6">Product Performance ({productRows.length} SKUs)</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Click any category chip to filter by that product line
            </Typography>
          </Box>
          <TableContainer
            sx={{
              borderRadius: '16px',
              border: '1px solid rgba(15, 23, 42, 0.06)',
              background: 'rgba(255, 255, 255, 0.36)',
            }}
          >
            <Table sx={{ minWidth: 640 }}>
              <TableHead>
                <TableRow>
                  <TableCell>Product</TableCell>
                  <TableCell>Category</TableCell>
                  <TableCell align="right">Units Sold</TableCell>
                  <TableCell sx={{ width: 180 }}>Revenue Share</TableCell>
                  <TableCell align="right">Revenue</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {productRows.map((p) => (
                  <TableRow key={p.product}>
                    <TableCell sx={{ fontWeight: 600 }}>{p.product}</TableCell>
                    <TableCell>
                      <Chip
                        size="small"
                        label={p.category}
                        onClick={() => onFilterCategory(p.category)}
                        sx={{
                          fontWeight: 600,
                          fontSize: '0.75rem',
                          borderRadius: '9999px',
                          bgcolor: 'rgba(255,255,255,0.7)',
                          border: '1px solid rgba(15, 23, 42, 0.08)',
                        }}
                      />
                    </TableCell>
                    <TableCell align="right" className="tabular-nums">
                      {p.units}
                    </TableCell>
                    <TableCell>
                      <LinearProgress
                        variant="determinate"
                        value={Math.round((p.revenue / maxRevenue) * 100)}
                        sx={{
                          height: 7,
                          borderRadius: 999,
                          bgcolor: 'rgba(15, 23, 42, 0.06)',
                          '& .MuiLinearProgress-bar': {
                            borderRadius: 999,
                            background: 'linear-gradient(90deg, #1d4ed8, #0f766e)',
                          },
                        }}
                      />
                    </TableCell>
                    <TableCell align="right" className="tabular-nums" sx={{ fontWeight: 700 }}>
                      ${p.revenue.toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    );
  }

  return (
    <Grid container spacing={2.5}>
      <Grid size={{ xs: 12, lg: 8 }}>
        <Card sx={{ height: '100%', minHeight: 390 }}>
          <CardContent sx={{ p: { xs: 2.25, sm: 3 }, height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Typography variant="h6" sx={{ mb: 0.35 }}>
              Revenue by Category
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
              Contribution across active product lines
            </Typography>
            <Box sx={{ width: '100%', height: 280, minWidth: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryBreakdown} margin={{ top: 8, right: 12, left: 4, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(15, 23, 42, 0.07)" vertical={false} />
                  <XAxis dataKey="category" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} width={52} tickFormatter={(v) => `$${v}`} />
                  <Tooltip
                    formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Revenue']}
                    contentStyle={{
                      background: 'rgba(255, 255, 255, 0.92)',
                      border: '1px solid rgba(255, 255, 255, 0.95)',
                      borderRadius: '14px',
                      boxShadow: '0 12px 28px rgba(15, 23, 42, 0.12)',
                    }}
                  />
                  <Bar dataKey="Revenue" fill={theme.palette.primary.main} radius={[10, 10, 4, 4]} maxBarSize={46} />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      <Grid size={{ xs: 12, lg: 4 }}>
        <Card sx={{ height: '100%' }}>
          <CardContent sx={{ p: { xs: 2.25, sm: 3 } }}>
            <Typography variant="h6" sx={{ mb: 0.35 }}>
              Channel Split
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
              Revenue share by customer device
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              {deviceBreakdown.map((item) => (
                <Box key={item.label}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.75 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {item.label}
                    </Typography>
                    <Typography variant="body2" className="tabular-nums" sx={{ color: 'text.secondary', fontWeight: 700 }}>
                      ${item.value.toLocaleString()} ({item.share}%)
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={item.share}
                    sx={{
                      height: 8,
                      borderRadius: 999,
                      bgcolor: 'rgba(15, 23, 42, 0.06)',
                      '& .MuiLinearProgress-bar': {
                        borderRadius: 999,
                        background: 'linear-gradient(90deg, #1d4ed8, #0f766e)',
                      },
                    }}
                  />
                </Box>
              ))}
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default SectionViews;
