import React, { useState } from 'react';
import {
  Box,
  IconButton,
  Typography,
  Avatar,
  Button,
  Menu,
  MenuItem,
  InputBase,
  Badge,
  ListItemIcon,
  Divider,
  Tooltip,
  useTheme,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import NotificationsNoneRoundedIcon from '@mui/icons-material/NotificationsNoneRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded';

const SECTION_META = {
  dashboard: {
    title: 'Performance Overview',
    subtitle: 'Real-time order volume, revenue flow, and fulfillment health',
  },
  orders: {
    title: 'Orders Ledger',
    subtitle: 'Inspect, search, and audit individual customer transactions',
  },
  customers: {
    title: 'Customers',
    subtitle: 'Spending distribution and ordering frequency across buyers',
  },
  products: {
    title: 'Product Catalog',
    subtitle: 'Unit velocity and category contribution across SKUs',
  },
  analytics: {
    title: 'Channel & Category Analytics',
    subtitle: 'Revenue breakdown by product line and purchase device',
  },
};

const INITIAL_NOTIFICATIONS = [
  { id: 'ORD-1043', title: 'Order #ORD-1043 is now Processing', meta: 'Marcus Johnson • $89.00', unread: true },
  { id: 'ORD-1044', title: 'Coffee Maker order awaiting confirmation', meta: 'Emily Davis • $249.00', unread: true },
  { id: 'ORD-1042', title: 'Order #ORD-1042 settled', meta: 'Sarah Wilson • $129.00', unread: false },
];

const glassIconBtnSx = {
  width: 42,
  height: 42,
  background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.78) 0%, rgba(255, 255, 255, 0.52) 100%)',
  backdropFilter: 'blur(16px)',
  WebkitBackdropFilter: 'blur(16px)',
  border: '1px solid rgba(255, 255, 255, 0.85)',
  boxShadow: '0 2px 10px -2px rgba(15, 23, 42, 0.06), inset 0 1px 0 #ffffff',
  color: 'text.primary',
  '&:hover': {
    background: 'rgba(255, 255, 255, 0.92)',
    transform: 'translateY(-1px)',
  },
};

const Header = ({
  handleDrawerToggle,
  searchQuery,
  setSearchQuery,
  activeSection,
  onExportCsv,
  onQuickSearchOrder,
  onShowToast,
}) => {
  const theme = useTheme();
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [anchorElNotif, setAnchorElNotif] = useState(null);
  const [anchorElProfile, setAnchorElProfile] = useState(null);

  const unreadCount = notifications.filter((n) => n.unread).length;
  const meta = SECTION_META[activeSection] || SECTION_META.dashboard;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: { xs: 'flex-start', lg: 'center' },
        justifyContent: 'space-between',
        flexDirection: { xs: 'column', lg: 'row' },
        gap: 2,
        mb: 3,
      }}
    >
      {/* Left Title Block */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <IconButton
          aria-label="Open navigation menu"
          onClick={handleDrawerToggle}
          sx={{ ...glassIconBtnSx, display: { md: 'none' } }}
        >
          <MenuRoundedIcon fontSize="small" />
        </IconButton>
        <Box>
          <Typography
            variant="h4"
            sx={{
              color: 'text.primary',
              fontSize: { xs: '1.45rem', sm: '1.85rem' },
              lineHeight: 1.15,
            }}
          >
            {meta.title}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.4 }}>
            {meta.subtitle}
          </Typography>
        </Box>
      </Box>

      {/* Right Action Cluster */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.25,
          flexWrap: 'wrap',
          width: { xs: '100%', lg: 'auto' },
          justifyContent: { xs: 'space-between', lg: 'flex-end' },
        }}
      >
        {/* Frosted Pill Search */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            px: 1.75,
            height: 42,
            flex: { xs: '1 1 220px', sm: '0 1 270px' },
            borderRadius: '9999px',
            background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.78) 0%, rgba(255, 255, 255, 0.56) 100%)',
            backdropFilter: 'blur(18px)',
            WebkitBackdropFilter: 'blur(18px)',
            border: '1px solid rgba(255, 255, 255, 0.85)',
            boxShadow: '0 2px 10px -2px rgba(15, 23, 42, 0.05), inset 0 1px 0 #ffffff',
            transition: 'all 0.2s ease',
            '&:focus-within': {
              background: 'rgba(255, 255, 255, 0.92)',
              borderColor: alpha(theme.palette.primary.main, 0.4),
              boxShadow: `0 0 0 3px ${alpha(theme.palette.primary.main, 0.12)}, inset 0 1px 0 #ffffff`,
            },
          }}
        >
          <SearchRoundedIcon sx={{ fontSize: 18, color: 'text.secondary', flexShrink: 0 }} />
          <InputBase
            placeholder="Search order, customer, SKU..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            sx={{
              flex: 1,
              fontSize: '0.875rem',
              color: 'text.primary',
              '& input::placeholder': {
                color: 'text.secondary',
                opacity: 0.85,
              },
            }}
          />
          {searchQuery && (
            <IconButton
              size="small"
              aria-label="Clear search"
              onClick={() => setSearchQuery('')}
              sx={{ p: 0.4, color: 'text.secondary' }}
            >
              <CloseRoundedIcon sx={{ fontSize: 16 }} />
            </IconButton>
          )}
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
          {/* Liquid Glass Primary / Secondary Export Button */}
          <Button
            variant="contained"
            startIcon={<DownloadRoundedIcon sx={{ fontSize: 18 }} />}
            onClick={onExportCsv}
            sx={{ height: 42, px: 2.25 }}
          >
            Export CSV
          </Button>

          {/* Notifications */}
          <Tooltip title="Notifications">
            <IconButton
              aria-label="Notifications"
              onClick={(e) => setAnchorElNotif(e.currentTarget)}
              sx={glassIconBtnSx}
            >
              <Badge
                badgeContent={unreadCount}
                color="primary"
                sx={{
                  '& .MuiBadge-badge': {
                    fontSize: '0.68rem',
                    height: 17,
                    minWidth: 17,
                  },
                }}
              >
                <NotificationsNoneRoundedIcon fontSize="small" />
              </Badge>
            </IconButton>
          </Tooltip>

          <Menu
            anchorEl={anchorElNotif}
            open={Boolean(anchorElNotif)}
            onClose={() => setAnchorElNotif(null)}
            slotProps={{
              paper: {
                sx: { minWidth: 300, maxWidth: 340, p: 0.5 },
              },
            }}
          >
            <Box
              sx={{
                px: 1.5,
                py: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                Activity Feed
              </Typography>
              {unreadCount > 0 && (
                <Button
                  size="small"
                  variant="text"
                  onClick={markAllRead}
                  sx={{ py: 0.25, px: 1, fontSize: '0.75rem' }}
                >
                  Mark all read
                </Button>
              )}
            </Box>
            <Divider sx={{ my: 0.5 }} />
            {notifications.map((item) => (
              <MenuItem
                key={item.id}
                onClick={() => {
                  setNotifications((prev) =>
                    prev.map((n) => (n.id === item.id ? { ...n, unread: false } : n))
                  );
                  setAnchorElNotif(null);
                  onQuickSearchOrder(item.id);
                }}
                sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25, py: 1.1 }}
              >
                <Box
                  sx={{
                    width: 7,
                    height: 7,
                    borderRadius: '50%',
                    mt: 0.8,
                    flexShrink: 0,
                    bgcolor: item.unread ? 'primary.main' : 'transparent',
                  }}
                />
                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="body2" sx={{ fontWeight: item.unread ? 600 : 500, whiteSpace: 'normal' }}>
                    {item.title}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    {item.meta}
                  </Typography>
                </Box>
              </MenuItem>
            ))}
          </Menu>

          {/* Profile */}
          <Avatar
            onClick={(e) => setAnchorElProfile(e.currentTarget)}
            sx={{
              width: 42,
              height: 42,
              background: 'linear-gradient(145deg, #0f172a 0%, #334155 100%)',
              color: '#ffffff',
              fontSize: '0.85rem',
              fontWeight: 700,
              cursor: 'pointer',
              border: '2px solid rgba(255, 255, 255, 0.9)',
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.14)',
              transition: 'transform 0.2s ease',
              '&:hover': { transform: 'scale(1.04)' },
            }}
          >
            AN
          </Avatar>

          <Menu
            anchorEl={anchorElProfile}
            open={Boolean(anchorElProfile)}
            onClose={() => setAnchorElProfile(null)}
            slotProps={{
              paper: {
                sx: { minWidth: 210, p: 0.5 },
              },
            }}
          >
            <Box sx={{ px: 1.5, py: 1 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                Anubhav
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                admin@orderly.io
              </Typography>
            </Box>
            <Divider sx={{ my: 0.5 }} />
            <MenuItem
              onClick={() => {
                setAnchorElProfile(null);
                onShowToast('Signed in as Anubhav (Store Administrator).');
              }}
            >
              <ListItemIcon>
                <PersonOutlineRoundedIcon fontSize="small" />
              </ListItemIcon>
              Account Profile
            </MenuItem>
            <MenuItem
              onClick={() => {
                setAnchorElProfile(null);
                onShowToast('Workspace preferences synced.');
              }}
            >
              <ListItemIcon>
                <SettingsOutlinedIcon fontSize="small" />
              </ListItemIcon>
              Workspace Settings
            </MenuItem>
            <Divider sx={{ my: 0.5 }} />
            <MenuItem
              onClick={() => {
                setAnchorElProfile(null);
                onShowToast('Demo session remains active.');
              }}
              sx={{ color: 'error.main' }}
            >
              <ListItemIcon>
                <LogoutRoundedIcon fontSize="small" color="error" />
              </ListItemIcon>
              Sign Out
            </MenuItem>
          </Menu>
        </Box>
      </Box>
    </Box>
  );
};

export default Header;
