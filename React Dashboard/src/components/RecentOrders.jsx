import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  Avatar,
  useTheme,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';

const getInitials = (name) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

const RecentOrders = ({ orders, limit, onSelectOrder, onViewAll, title = 'Recent Orders', subtitle = 'Click any order row to inspect fulfillment details' }) => {
  const theme = useTheme();

  const getStatusKey = (status) => {
    switch (status) {
      case 'Completed':
        return 'success';
      case 'Processing':
        return 'info';
      case 'Pending':
        return 'warning';
      case 'Cancelled':
        return 'error';
      default:
        return 'info';
    }
  };

  const displayOrders = limit ? orders.slice(0, limit) : orders;

  return (
    <Card>
      <CardContent sx={{ p: { xs: 2.25, sm: 3 }, '&:last-child': { pb: { xs: 2.25, sm: 3 } } }}>
        <Box
          sx={{
            mb: 2.5,
            display: 'flex',
            alignItems: { xs: 'flex-start', sm: 'center' },
            justifyContent: 'space-between',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 1.5,
          }}
        >
          <Box>
            <Typography variant="h6" sx={{ color: 'text.primary', mb: 0.35 }}>
              {title}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {subtitle}
            </Typography>
          </Box>

          {onViewAll && orders.length > (limit || 0) && (
            <Button
              variant="outlined"
              size="small"
              endIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />}
              onClick={onViewAll}
            >
              View all ({orders.length})
            </Button>
          )}
        </Box>

        {displayOrders.length === 0 ? (
          <Box sx={{ p: 5, textAlign: 'center' }}>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              No orders found matching the selected criteria.
            </Typography>
          </Box>
        ) : (
          <TableContainer
            sx={{
              overflowX: 'auto',
              borderRadius: '16px',
              border: '1px solid rgba(15, 23, 42, 0.06)',
              background: 'rgba(255, 255, 255, 0.36)',
            }}
          >
            <Table sx={{ minWidth: 740 }} aria-label="orders table">
              <TableHead>
                <TableRow>
                  <TableCell>Order ID</TableCell>
                  <TableCell>Customer</TableCell>
                  <TableCell>Product</TableCell>
                  <TableCell>Category</TableCell>
                  <TableCell>Channel</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell align="right">Amount</TableCell>
                  <TableCell align="right">Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {displayOrders.map((order) => {
                  const dateObj = new Date(`${order.date}T00:00:00`);
                  const formattedDate = dateObj.toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  });
                  const statusKey = getStatusKey(order.status);
                  const statusColor = theme.palette[statusKey].main;

                  return (
                    <TableRow
                      key={order.id}
                      onClick={() => onSelectOrder && onSelectOrder(order)}
                      sx={{ cursor: onSelectOrder ? 'pointer' : 'default' }}
                    >
                      <TableCell className="tabular-nums" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                        {order.id}
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                          <Avatar
                            sx={{
                              width: 28,
                              height: 28,
                              fontSize: '0.7rem',
                              fontWeight: 700,
                              bgcolor: alpha(theme.palette.primary.main, 0.1),
                              color: theme.palette.primary.main,
                            }}
                          >
                            {getInitials(order.customer)}
                          </Avatar>
                          <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 600 }}>
                            {order.customer}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell sx={{ color: 'text.primary', fontWeight: 500 }}>
                        {order.product}
                        {order.quantity > 1 && (
                          <Typography component="span" variant="caption" sx={{ color: 'text.secondary', ml: 0.75 }}>
                            ×{order.quantity}
                          </Typography>
                        )}
                      </TableCell>
                      <TableCell sx={{ color: 'text.secondary' }}>{order.category}</TableCell>
                      <TableCell sx={{ color: 'text.secondary' }}>
                        {order.device === 'PC' ? 'Desktop' : order.device}
                      </TableCell>
                      <TableCell className="tabular-nums" sx={{ color: 'text.secondary' }}>
                        {formattedDate}
                      </TableCell>
                      <TableCell align="right" className="tabular-nums" sx={{ color: 'text.primary', fontWeight: 700 }}>
                        ${order.amount.toFixed(2)}
                      </TableCell>
                      <TableCell align="right">
                        <Chip
                          size="small"
                          label={
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                              <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: statusColor }} />
                              <span>{order.status}</span>
                            </Box>
                          }
                          sx={{
                            fontWeight: 600,
                            fontSize: '0.75rem',
                            borderRadius: '9999px',
                            px: 0.5,
                            bgcolor: alpha(statusColor, 0.1),
                            color: statusColor,
                            border: `1px solid ${alpha(statusColor, 0.22)}`,
                          }}
                        />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </CardContent>
    </Card>
  );
};

export default RecentOrders;
