import React, { useMemo } from 'react';
import { Card, CardContent, Typography, Box, ButtonBase, useTheme } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const StatusTooltip = ({ active, payload, totalOrders }) => {
  if (active && payload && payload.length) {
    const item = payload[0];
    const pct = totalOrders > 0 ? Math.round((item.value / totalOrders) * 100) : 0;
    return (
      <Box
        sx={{
          background: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.95)',
          px: 1.75,
          py: 1.25,
          borderRadius: '14px',
          boxShadow: '0 12px 28px rgba(15, 23, 42, 0.14)',
          display: 'flex',
          alignItems: 'center',
          gap: 1.25,
        }}
      >
        <Box sx={{ width: 9, height: 9, borderRadius: '50%', bgcolor: item.payload.fill }} />
        <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 600 }}>
          {item.name}
        </Typography>
        <Typography variant="body2" className="tabular-nums" sx={{ color: 'text.secondary', fontWeight: 700, ml: 1 }}>
          {item.value} ({pct}%)
        </Typography>
      </Box>
    );
  }
  return null;
};

const OrderStatusChart = ({ orders, selectedStatus = 'all', onSelectStatus }) => {
  const theme = useTheme();

  const STATUS_COLORS = {
    Completed: theme.palette.success.main,
    Processing: theme.palette.info.main,
    Pending: theme.palette.warning.main,
    Cancelled: theme.palette.error.main,
  };

  const chartData = useMemo(() => {
    if (!orders || orders.length === 0) return [];

    const counts = orders.reduce((acc, order) => {
      acc[order.status] = (acc[order.status] || 0) + 1;
      return acc;
    }, {});

    return ['Completed', 'Processing', 'Pending', 'Cancelled']
      .filter((status) => counts[status] > 0)
      .map((status) => ({
        name: status,
        value: counts[status],
      }));
  }, [orders]);

  const totalOrders = chartData.reduce((sum, entry) => sum + entry.value, 0);

  return (
    <Card sx={{ height: '100%', minHeight: { xs: 360, sm: 420 } }}>
      <CardContent
        sx={{
          p: { xs: 2.25, sm: 3 },
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          '&:last-child': { pb: { xs: 2.25, sm: 3 } },
        }}
      >
        <Box sx={{ mb: 1.5 }}>
          <Typography variant="h6" sx={{ color: 'text.primary', mb: 0.35 }}>
            Order Status Mix
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Click a status pill below to filter
          </Typography>
        </Box>

        {chartData.length === 0 ? (
          <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 260 }}>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              No orders match the current filters.
            </Typography>
          </Box>
        ) : (
          <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            {/* Centered Donut Container */}
            <Box sx={{ position: 'relative', width: '100%', height: 230 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={66}
                    outerRadius={94}
                    paddingAngle={4}
                    dataKey="value"
                    stroke="rgba(255, 255, 255, 0.7)"
                    strokeWidth={1.5}
                    cornerRadius={8}
                  >
                    {chartData.map((entry) => (
                      <Cell
                        key={entry.name}
                        fill={STATUS_COLORS[entry.name] || theme.palette.text.secondary}
                        opacity={selectedStatus === 'all' || selectedStatus === entry.name ? 1 : 0.35}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<StatusTooltip totalOrders={totalOrders} />} />
                </PieChart>
              </ResponsiveContainer>

              <Box
                sx={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  textAlign: 'center',
                  pointerEvents: 'none',
                }}
              >
                <Typography variant="h4" className="tabular-nums" sx={{ color: 'text.primary', lineHeight: 1.1 }}>
                  {totalOrders}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: 'text.secondary',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    fontSize: '0.66rem',
                  }}
                >
                  Orders
                </Typography>
              </Box>
            </Box>

            {/* Interactive Glass Status Pills */}
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, mt: 1 }}>
              {chartData.map((entry) => {
                const color = STATUS_COLORS[entry.name];
                const isSelected = selectedStatus === entry.name;
                const pct = totalOrders > 0 ? Math.round((entry.value / totalOrders) * 100) : 0;

                return (
                  <ButtonBase
                    key={entry.name}
                    onClick={() => onSelectStatus && onSelectStatus(entry.name)}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      px: 1.5,
                      py: 0.9,
                      borderRadius: '14px',
                      textAlign: 'left',
                      background: isSelected
                        ? alpha(color, 0.12)
                        : 'rgba(255, 255, 255, 0.5)',
                      border: `1px solid ${isSelected ? alpha(color, 0.35) : 'rgba(255, 255, 255, 0.8)'}`,
                      boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.85)',
                      transition: 'all 0.18s ease',
                      '&:hover': {
                        background: alpha(color, 0.09),
                      },
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.9, minWidth: 0 }}>
                      <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: color, flexShrink: 0 }} />
                      <Typography variant="caption" noWrap sx={{ color: 'text.primary', fontWeight: 600 }}>
                        {entry.name}
                      </Typography>
                    </Box>
                    <Typography variant="caption" className="tabular-nums" sx={{ color: 'text.secondary', fontWeight: 700, ml: 1 }}>
                      {pct}%
                    </Typography>
                  </ButtonBase>
                );
              })}
            </Box>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default OrderStatusChart;
