import React from 'react';
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Avatar,
  useTheme,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import ReceiptLongRoundedIcon from '@mui/icons-material/ReceiptLongRounded';
import PeopleAltRoundedIcon from '@mui/icons-material/PeopleAltRounded';
import Inventory2RoundedIcon from '@mui/icons-material/Inventory2Rounded';
import InsightsRoundedIcon from '@mui/icons-material/InsightsRounded';
import { glassSurface } from '../theme';

const drawerWidth = 264;

const menuItems = [
  { id: 'dashboard', text: 'Overview', icon: <DashboardRoundedIcon fontSize="small" /> },
  { id: 'orders', text: 'Orders', icon: <ReceiptLongRoundedIcon fontSize="small" /> },
  { id: 'customers', text: 'Customers', icon: <PeopleAltRoundedIcon fontSize="small" /> },
  { id: 'products', text: 'Products', icon: <Inventory2RoundedIcon fontSize="small" /> },
  { id: 'analytics', text: 'Analytics', icon: <InsightsRoundedIcon fontSize="small" /> },
];

const Sidebar = ({ mobileOpen, handleDrawerToggle, activeSection, onSelectSection }) => {
  const theme = useTheme();

  const drawerContent = (
    <Box
      sx={{
        ...glassSurface,
        height: '100%',
        borderRadius: { xs: '0 24px 24px 0', md: '24px' },
        display: 'flex',
        flexDirection: 'column',
        p: 2,
      }}
    >
      {/* Brand Lockup */}
      <Box sx={{ px: 1.5, pt: 1, pb: 2.5, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box
          sx={{
            width: 38,
            height: 38,
            borderRadius: '12px',
            background: 'linear-gradient(145deg, #1d4ed8 0%, #0f766e 100%)',
            boxShadow:
              '0 6px 16px -3px rgba(29, 78, 216, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            fontWeight: 800,
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontSize: '1.05rem',
            letterSpacing: '-0.03em',
          }}
        >
          OA
        </Box>
        <Box>
          <Typography
            variant="subtitle1"
            sx={{
              fontFamily: '"Plus Jakarta Sans", sans-serif',
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              color: 'text.primary',
            }}
          >
            Orderly
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
            Commerce Suite
          </Typography>
        </Box>
      </Box>

      {/* Section Label */}
      <Typography
        variant="overline"
        sx={{
          px: 1.5,
          mb: 1,
          fontSize: '0.68rem',
          fontWeight: 700,
          letterSpacing: '0.08em',
          color: 'text.secondary',
          opacity: 0.8,
        }}
      >
        Workspace
      </Typography>

      {/* Navigation Links */}
      <List sx={{ p: 0, flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 0.75 }}>
        {menuItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <ListItem key={item.id} disablePadding>
              <ListItemButton
                selected={isActive}
                onClick={() => onSelectSection(item.id)}
                sx={{
                  borderRadius: '14px',
                  px: 1.5,
                  py: 1.1,
                  color: isActive ? theme.palette.primary.main : theme.palette.text.secondary,
                  background: isActive
                    ? 'linear-gradient(180deg, rgba(255, 255, 255, 0.92) 0%, rgba(255, 255, 255, 0.74) 100%)'
                    : 'transparent',
                  border: isActive
                    ? '1px solid rgba(255, 255, 255, 0.95)'
                    : '1px solid transparent',
                  boxShadow: isActive
                    ? '0 4px 14px -2px rgba(15, 23, 42, 0.08), inset 0 1px 0 #ffffff'
                    : 'none',
                  transition: 'all 0.2s cubic-bezier(0.22, 1, 0.36, 1)',
                  '&:hover': {
                    background: isActive
                      ? 'linear-gradient(180deg, rgba(255, 255, 255, 0.96) 0%, rgba(255, 255, 255, 0.82) 100%)'
                      : 'rgba(255, 255, 255, 0.45)',
                    color: isActive ? theme.palette.primary.main : theme.palette.text.primary,
                  },
                  '&.Mui-selected': {
                    backgroundColor: 'transparent',
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    color: 'inherit',
                    minWidth: 34,
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.text}
                  slotProps={{
                    primary: {
                      fontWeight: isActive ? 700 : 500,
                      fontSize: '0.9rem',
                      color: isActive ? theme.palette.text.primary : 'inherit',
                    },
                  }}
                />
                {isActive && (
                  <Box
                    sx={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      bgcolor: theme.palette.primary.main,
                      boxShadow: `0 0 0 3px ${alpha(theme.palette.primary.main, 0.16)}`,
                    }}
                  />
                )}
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      {/* Account Capsule */}
      <Box
        sx={{
          mt: 2,
          p: 1.5,
          borderRadius: '18px',
          background: 'rgba(255, 255, 255, 0.48)',
          border: '1px solid rgba(255, 255, 255, 0.78)',
          boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.9)',
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
        }}
      >
        <Avatar
          sx={{
            width: 38,
            height: 38,
            bgcolor: alpha(theme.palette.primary.main, 0.12),
            color: theme.palette.primary.main,
            border: '1px solid rgba(255, 255, 255, 0.9)',
            fontWeight: 700,
            fontSize: '0.85rem',
          }}
        >
          AN
        </Avatar>
        <Box sx={{ minWidth: 0 }}>
          <Typography
            variant="subtitle2"
            noWrap
            sx={{ fontWeight: 700, color: 'text.primary', lineHeight: 1.25 }}
          >
            Anubhav
          </Typography>
          <Typography variant="caption" noWrap sx={{ color: 'text.secondary', display: 'block' }}>
            Store Administrator
          </Typography>
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}>
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: drawerWidth,
            p: 0,
          },
        }}
      >
        {drawerContent}
      </Drawer>

      <Drawer
        variant="permanent"
        open
        sx={{
          display: { xs: 'none', md: 'block' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: drawerWidth,
            p: 2,
            pr: 0,
            height: '100vh',
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </Box>
  );
};

export default Sidebar;
