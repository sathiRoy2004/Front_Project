import React, { useMemo, useState } from 'react';
import { Card, CardContent, Typography, Box, Button, useTheme } from '@mui/material';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { glassPillWell } from '../theme';

const RevenueTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <Box
        sx={{
          background: 'rgba(255, 255, 255, 0.88)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          border: '1px solid rgba(255, 255, 255, 0.95)',
          p: 1.75,
          borderRadius: '16px',
          boxShadow: '0 14px 32px rgba(15, 23, 42, 0.14), inset 0 1px 0 #ffffff',
          minWidth: 165,
        }}
      >
        <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, display: 'block', mb: 1 }}>
          {label}
        </Typography>
        {payload.map((entry) => (
          <Box
            key={entry.name}
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 2,
              py: 0.35,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: entry.color }} />
              <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                {entry.name}
              </Typography>
            </Box>
            <Typography variant="body2" className="tabular-nums" sx={{ color: 'text.primary', fontWeight: 700 }}>
              {entry.name === 'Revenue' ? `$${entry.value.toLocaleString()}` : entry.value.toLocaleString()}
            </Typography>
          </Box>
        ))}
      </Box>
    );
  }
  return null;
};

const RevenueChart = ({ orders }) => {
  const theme = useTheme();
  const [metricView, setMetricView] = useState('both'); // 'both' | 'revenue' | 'sales'

  const chartData = useMemo(() => {
    if (!orders || orders.length === 0) return [];

    const grouped = orders.reduce((acc, order) => {
      const date = order.date;
      if (!acc[date]) {
        acc[date] = { date, Revenue: 0, Units: 0 };
      }
      acc[date].Revenue += order.amount;
      acc[date].Units += order.quantity;
      return acc;
    }, {});

    return Object.keys(grouped)
      .sort()
      .map((date) => {
        const dateObj = new Date(`${date}T00:00:00`);
        const formattedDate = dateObj.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
        });
        return {
          ...grouped[date],
          name: formattedDate,
        };
      });
  }, [orders]);

  const showRevenue = metricView === 'both' || metricView === 'revenue';
  const showUnits = metricView === 'both' || metricView === 'sales';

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
        <Box
          sx={{
            mb: 3,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 1.5,
          }}
        >
          <Box>
            <Typography variant="h6" sx={{ color: 'text.primary', mb: 0.35 }}>
              Revenue &amp; Unit Velocity
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Daily transaction trajectory for the active filter scope
            </Typography>
          </Box>

          {/* Segmented Glass Switcher */}
          <Box
            sx={{
              ...glassPillWell,
              display: 'inline-flex',
              p: '3px',
              borderRadius: '9999px',
              gap: 0.25,
            }}
          >
            {[
              { id: 'both', label: 'Combined' },
              { id: 'revenue', label: 'Revenue' },
              { id: 'sales', label: 'Units' },
            ].map((opt) => {
              const active = metricView === opt.id;
              return (
                <Button
                  key={opt.id}
                  size="small"
                  onClick={() => setMetricView(opt.id)}
                  sx={{
                    minWidth: 0,
                    px: 1.5,
                    py: 0.45,
                    fontSize: '0.76rem',
                    fontWeight: active ? 700 : 500,
                    color: active ? 'text.primary' : 'text.secondary',
                    background: active
                      ? 'linear-gradient(180deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.82) 100%)'
                      : 'transparent',
                    boxShadow: active ? '0 2px 8px rgba(15, 23, 42, 0.08)' : 'none',
                  }}
                >
                  {opt.label}
                </Button>
              );
            })}
          </Box>
        </Box>

        {chartData.length === 0 ? (
          <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 260 }}>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              No transactions match the current filters.
            </Typography>
          </Box>
        ) : (
          <Box sx={{ width: '100%', minWidth: 0, flexGrow: 1, height: 290 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 12, left: 2, bottom: 0 }}>
                <defs>
                  <linearGradient id="glassRevenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={theme.palette.primary.main} stopOpacity={0.26} />
                    <stop offset="95%" stopColor={theme.palette.primary.main} stopOpacity={0.01} />
                  </linearGradient>
                  <linearGradient id="glassUnitsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={theme.palette.secondary.main} stopOpacity={0.24} />
                    <stop offset="95%" stopColor={theme.palette.secondary.main} stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(15, 23, 42, 0.07)" vertical={false} />
                <XAxis
                  dataKey="name"
                  stroke="#64748b"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  dy={8}
                  minTickGap={22}
                />
                {showRevenue && (
                  <YAxis
                    yAxisId="left"
                    stroke="#64748b"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    width={52}
                    tickFormatter={(v) => `$${v}`}
                  />
                )}
                {showUnits && (
                  <YAxis
                    yAxisId="right"
                    orientation={showRevenue ? 'right' : 'left'}
                    stroke="#64748b"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    width={32}
                    allowDecimals={false}
                  />
                )}
                <Tooltip
                  content={<RevenueTooltip />}
                  cursor={{ stroke: 'rgba(29, 78, 216, 0.25)', strokeWidth: 1, strokeDasharray: '4 4' }}
                />

                {showRevenue && (
                  <Area
                    yAxisId="left"
                    type="monotone"
                    dataKey="Revenue"
                    stroke={theme.palette.primary.main}
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#glassRevenueGrad)"
                    activeDot={{ r: 5, strokeWidth: 2, stroke: '#ffffff', fill: theme.palette.primary.main }}
                  />
                )}
                {showUnits && (
                  <Area
                    yAxisId="right"
                    type="monotone"
                    dataKey="Units"
                    stroke={theme.palette.secondary.main}
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#glassUnitsGrad)"
                    activeDot={{ r: 5, strokeWidth: 2, stroke: '#ffffff', fill: theme.palette.secondary.main }}
                  />
                )}
              </AreaChart>
            </ResponsiveContainer>
          </Box>
        )}

        {/* Clean Legend Footer */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5, mt: 1.5, pt: 1.5, borderTop: '1px solid rgba(15, 23, 42, 0.06)' }}>
          {showRevenue && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: 'primary.main' }} />
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                Revenue (USD)
              </Typography>
            </Box>
          )}
          {showUnits && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: 'secondary.main' }} />
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                Units Sold
              </Typography>
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default RevenueChart;
