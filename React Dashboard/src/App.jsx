import React, { useState, useMemo } from 'react';
import {
  Box,
  CssBaseline,
  ThemeProvider,
  Grid,
  Snackbar,
  Alert,
} from '@mui/material';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import InventoryIcon from '@mui/icons-material/Inventory';
import PeopleIcon from '@mui/icons-material/People';

import theme from './theme';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import StatCard from './components/StatCard';
import RevenueChart from './components/RevenueChart';
import OrderStatusChart from './components/OrderStatusChart';
import RecentOrders from './components/RecentOrders';
import OrderDetailDrawer from './components/OrderDetailDrawer';
import SectionViews from './components/SectionViews';

import { mockOrders } from './data/orders';

const REFERENCE_TODAY = new Date('2026-09-29T00:00:00');

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [selectedDateRange, setSelectedDateRange] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedDevice, setSelectedDevice] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [toast, setToast] = useState({ open: false, message: '', severity: 'info' });

  const handleDrawerToggle = () => {
    setMobileOpen((prev) => !prev);
  };

  const resetFilters = () => {
    setSelectedDateRange('all');
    setSelectedCategory('all');
    setSelectedStatus('all');
    setSelectedDevice('all');
    setSearchQuery('');
  };

  const hasActiveFilters =
    selectedDateRange !== 'all' ||
    selectedCategory !== 'all' ||
    selectedStatus !== 'all' ||
    selectedDevice !== 'all' ||
    searchQuery.trim() !== '';

  const filteredOrders = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return mockOrders.filter((order) => {
      if (selectedStatus !== 'all' && order.status !== selectedStatus) return false;
      if (selectedCategory !== 'all' && order.category !== selectedCategory) return false;
      if (selectedDevice !== 'all' && order.device !== selectedDevice) return false;

      if (query) {
        const matches =
          order.customer.toLowerCase().includes(query) ||
          order.product.toLowerCase().includes(query) ||
          order.id.toLowerCase().includes(query) ||
          order.category.toLowerCase().includes(query);
        if (!matches) return false;
      }

      if (selectedDateRange !== 'all') {
        const orderDate = new Date(`${order.date}T00:00:00`);
        const diffDays = Math.floor((REFERENCE_TODAY - orderDate) / (1000 * 60 * 60 * 24));

        if (selectedDateRange === 'today' && diffDays !== 0) return false;
        if (selectedDateRange === '7days' && (diffDays < 0 || diffDays > 7)) return false;
        if (selectedDateRange === '30days' && (diffDays < 0 || diffDays > 30)) return false;
        if (selectedDateRange === '90days' && (diffDays < 0 || diffDays > 90)) return false;
      }

      return true;
    });
  }, [selectedDateRange, selectedCategory, selectedStatus, selectedDevice, searchQuery]);

  const metrics = useMemo(() => {
    const totalAllRevenue = mockOrders.reduce((sum, o) => sum + o.amount, 0);
    const totalRevenue = filteredOrders.reduce((sum, o) => sum + o.amount, 0);
    const totalSales = filteredOrders.reduce((sum, o) => sum + o.quantity, 0);
    const totalOrders = filteredOrders.length;
    const uniqueCustomers = new Set(filteredOrders.map((o) => o.customer)).size;
    const completedCount = filteredOrders.filter((o) => o.status === 'Completed').length;

    const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
    const avgItemsPerOrder = totalOrders > 0 ? totalSales / totalOrders : 0;
    const completionRate = totalOrders > 0 ? Math.round((completedCount / totalOrders) * 100) : 0;
    const revenueShare = totalAllRevenue > 0 ? Math.round((totalRevenue / totalAllRevenue) * 100) : 0;

    return {
      revenue: totalRevenue,
      sales: totalSales,
      orders: totalOrders,
      customers: uniqueCustomers,
      avgOrderValue,
      avgItemsPerOrder,
      completionRate,
      revenueShare,
    };
  }, [filteredOrders]);

  const handleExportCsv = () => {
    if (filteredOrders.length === 0) {
      setToast({ open: true, message: 'No matching orders to export.', severity: 'warning' });
      return;
    }

    const headers = ['Order ID', 'Customer', 'Product', 'Category', 'Date', 'Quantity', 'Device', 'Amount', 'Status'];
    const rows = filteredOrders.map((o) => [
      o.id,
      `"${o.customer}"`,
      `"${o.product}"`,
      `"${o.category}"`,
      o.date,
      o.quantity,
      o.device,
      o.amount,
      o.status,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `orderly-export-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    setToast({
      open: true,
      message: `Exported ${filteredOrders.length} orders to CSV.`,
      severity: 'success',
    });
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', minHeight: '100vh' }}>
        <Sidebar
          mobileOpen={mobileOpen}
          handleDrawerToggle={handleDrawerToggle}
          activeSection={activeSection}
          onSelectSection={(sec) => {
            setActiveSection(sec);
            setMobileOpen(false);
          }}
        />

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            minWidth: 0,
            px: { xs: 2, sm: 3, md: 4 },
            py: { xs: 2, md: 3 },
            maxWidth: '1600px',
            mx: 'auto',
          }}
        >
          <Header
            handleDrawerToggle={handleDrawerToggle}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            activeSection={activeSection}
            onExportCsv={handleExportCsv}
            onQuickSearchOrder={(query) => {
              setSearchQuery(query);
              setActiveSection('orders');
            }}
            onShowToast={(message, severity = 'info') => setToast({ open: true, message, severity })}
          />

          <FilterBar
            selectedDateRange={selectedDateRange}
            setSelectedDateRange={setSelectedDateRange}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedStatus={selectedStatus}
            setSelectedStatus={setSelectedStatus}
            selectedDevice={selectedDevice}
            setSelectedDevice={setSelectedDevice}
            resetFilters={resetFilters}
            hasActiveFilters={hasActiveFilters}
            resultCount={filteredOrders.length}
            totalCount={mockOrders.length}
          />

          {activeSection === 'dashboard' ? (
            <>
              <Grid container spacing={2.5} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                  <StatCard
                    title="Total Revenue"
                    value={`$${metrics.revenue.toLocaleString()}`}
                    badge={`${metrics.revenueShare}% of total`}
                    comparisonText={`Avg $${metrics.avgOrderValue.toFixed(0)} / order`}
                    icon={<AttachMoneyIcon fontSize="small" />}
                    accentColor={theme.palette.primary.main}
                    tone="positive"
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                  <StatCard
                    title="Units Sold"
                    value={metrics.sales.toLocaleString()}
                    badge={`${metrics.avgItemsPerOrder.toFixed(1)} / order`}
                    comparisonText="Across filtered orders"
                    icon={<ShoppingBagIcon fontSize="small" />}
                    accentColor={theme.palette.secondary.main}
                    tone="positive"
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                  <StatCard
                    title="Order Volume"
                    value={metrics.orders.toLocaleString()}
                    badge={`${metrics.completionRate}% fulfilled`}
                    comparisonText="Completed rate"
                    icon={<InventoryIcon fontSize="small" />}
                    accentColor="#0369a1"
                    tone={metrics.completionRate >= 50 ? 'positive' : 'neutral'}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                  <StatCard
                    title="Active Customers"
                    value={metrics.customers.toLocaleString()}
                    badge="100% unique"
                    comparisonText="Distinct buyers"
                    icon={<PeopleIcon fontSize="small" />}
                    accentColor="#b45309"
                    tone="neutral"
                  />
                </Grid>
              </Grid>

              <Grid container spacing={2.5} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, lg: 8 }}>
                  <RevenueChart orders={filteredOrders} />
                </Grid>
                <Grid size={{ xs: 12, lg: 4 }}>
                  <OrderStatusChart
                    orders={filteredOrders}
                    selectedStatus={selectedStatus}
                    onSelectStatus={(status) =>
                      setSelectedStatus((prev) => (prev === status ? 'all' : status))
                    }
                  />
                </Grid>
              </Grid>

              <Box sx={{ mb: 4 }}>
                <RecentOrders
                  orders={filteredOrders}
                  limit={10}
                  onSelectOrder={setSelectedOrder}
                  onViewAll={() => setActiveSection('orders')}
                />
              </Box>
            </>
          ) : (
            <SectionViews
              section={activeSection}
              orders={filteredOrders}
              onSelectOrder={setSelectedOrder}
              onFilterCategory={(cat) => {
                setSelectedCategory((prev) => (prev === cat ? 'all' : cat));
              }}
            />
          )}
        </Box>
      </Box>

      <OrderDetailDrawer
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
      />

      <Snackbar
        open={toast.open}
        autoHideDuration={3000}
        onClose={() => setToast((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={() => setToast((prev) => ({ ...prev, open: false }))}
          severity={toast.severity}
          variant="filled"
          sx={{
            borderRadius: '14px',
            backdropFilter: 'blur(16px)',
            boxShadow: '0 12px 28px rgba(15, 23, 42, 0.16)',
          }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </ThemeProvider>
  );
}

export default App;
