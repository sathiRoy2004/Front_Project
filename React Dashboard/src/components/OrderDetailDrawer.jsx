import React from 'react';
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Divider,
  Chip,
  Button,
  useTheme,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { glassSurface } from '../theme';

const OrderDetailDrawer = ({ order, onClose }) => {
  const theme = useTheme();

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return theme.palette.success.main;
      case 'Processing':
        return theme.palette.info.main;
      case 'Pending':
        return theme.palette.warning.main;
      case 'Cancelled':
        return theme.palette.error.main;
      default:
        return theme.palette.primary.main;
    }
  };

  return (
    <Drawer
      anchor="right"
      open={Boolean(order)}
      onClose={onClose}
      slotProps={{
        paper: {
          sx: {
            width: { xs: '100%', sm: 400 },
            p: 2,
          },
        },
      }}
    >
      {order && (
        <Box
          sx={{
            ...glassSurface,
            background: 'rgba(255, 255, 255, 0.84)',
            height: '100%',
            borderRadius: '24px',
            p: 3,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5 }}>
            <Box>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: '0.06em' }}>
                ORDER RECORD
              </Typography>
              <Typography variant="h6" className="tabular-nums">
                {order.id}
              </Typography>
            </Box>
            <IconButton
              onClick={onClose}
              aria-label="Close details"
              sx={{
                background: 'rgba(15, 23, 42, 0.05)',
                '&:hover': { background: 'rgba(15, 23, 42, 0.1)' },
              }}
            >
              <CloseRoundedIcon fontSize="small" />
            </IconButton>
          </Box>

          <Box
            sx={{
              p: 2.25,
              borderRadius: '18px',
              background: 'rgba(255, 255, 255, 0.65)',
              border: '1px solid rgba(255, 255, 255, 0.9)',
              mb: 2.5,
            }}
          >
            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
              Order Total
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 0.5 }}>
              <Typography variant="h4" className="tabular-nums">
                ${order.amount.toFixed(2)}
              </Typography>
              <Chip
                size="small"
                label={order.status}
                sx={{
                  fontWeight: 700,
                  borderRadius: '9999px',
                  bgcolor: alpha(getStatusColor(order.status), 0.12),
                  color: getStatusColor(order.status),
                }}
              />
            </Box>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.75, flexGrow: 1 }}>
            {[
              { label: 'Customer', value: order.customer },
              { label: 'Product', value: order.product },
              { label: 'Category', value: order.category },
              { label: 'Quantity', value: `${order.quantity} unit${order.quantity > 1 ? 's' : ''}` },
              { label: 'Purchase Channel', value: order.device === 'PC' ? 'Desktop Web' : order.device },
              {
                label: 'Order Date',
                value: new Date(`${order.date}T00:00:00`).toLocaleDateString('en-US', {
                  weekday: 'short',
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                }),
              },
            ].map((row) => (
              <Box
                key={row.label}
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  py: 0.75,
                  borderBottom: '1px solid rgba(15, 23, 42, 0.06)',
                }}
              >
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {row.label}
                </Typography>
                <Typography variant="body2" className="tabular-nums" sx={{ color: 'text.primary', fontWeight: 600 }}>
                  {row.value}
                </Typography>
              </Box>
            ))}
          </Box>

          <Divider sx={{ my: 2 }} />

          <Button variant="outlined" fullWidth onClick={onClose}>
            Close Inspector
          </Button>
        </Box>
      )}
    </Drawer>
  );
};

export default OrderDetailDrawer;
