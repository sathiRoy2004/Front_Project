import React from 'react';
import {
  Box,
  FormControl,
  Select,
  MenuItem,
  Button,
  Typography,
  InputLabel,
  Chip,
} from '@mui/material';
import TuneRoundedIcon from '@mui/icons-material/TuneRounded';
import RestartAltRoundedIcon from '@mui/icons-material/RestartAltRounded';
import { categories, statuses } from '../data/orders';
import { glassSurface, glassPillWell } from '../theme';

const dateRanges = [
  { value: 'all', label: 'All Time' },
  { value: 'today', label: 'Today (Sep 29)' },
  { value: '7days', label: '7 Days' },
  { value: '30days', label: '30 Days' },
  { value: '90days', label: '90 Days' },
];

const devices = [
  { value: 'all', label: 'All' },
  { value: 'Mobile', label: 'Mobile' },
  { value: 'Tablet', label: 'Tablet' },
  { value: 'PC', label: 'Desktop' },
];

const FilterBar = ({
  selectedDateRange,
  setSelectedDateRange,
  selectedCategory,
  setSelectedCategory,
  selectedStatus,
  setSelectedStatus,
  selectedDevice,
  setSelectedDevice,
  resetFilters,
  hasActiveFilters,
  resultCount,
  totalCount,
}) => {
  return (
    <Box
      sx={{
        ...glassSurface,
        borderRadius: '22px',
        p: { xs: 1.75, sm: 2 },
        mb: 3,
        display: 'flex',
        flexWrap: 'wrap',
        gap: 1.5,
        alignItems: 'center',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mr: 0.5 }}>
        <Box
          sx={{
            width: 32,
            height: 32,
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(29, 78, 216, 0.08)',
            color: 'primary.main',
          }}
        >
          <TuneRoundedIcon sx={{ fontSize: 18 }} />
        </Box>
        <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 700 }}>
          Filters
        </Typography>
      </Box>

      <FormControl size="small" sx={{ minWidth: { xs: 'calc(50% - 6px)', sm: 145 } }}>
        <InputLabel id="date-range-label">Period</InputLabel>
        <Select
          labelId="date-range-label"
          value={selectedDateRange}
          label="Period"
          onChange={(e) => setSelectedDateRange(e.target.value)}
        >
          {dateRanges.map((range) => (
            <MenuItem key={range.value} value={range.value}>
              {range.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl size="small" sx={{ minWidth: { xs: 'calc(50% - 6px)', sm: 155 } }}>
        <InputLabel id="category-label">Category</InputLabel>
        <Select
          labelId="category-label"
          value={selectedCategory}
          label="Category"
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <MenuItem value="all">All Categories</MenuItem>
          {categories.map((cat) => (
            <MenuItem key={cat} value={cat}>
              {cat}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 140 } }}>
        <InputLabel id="status-label">Status</InputLabel>
        <Select
          labelId="status-label"
          value={selectedStatus}
          label="Status"
          onChange={(e) => setSelectedStatus(e.target.value)}
        >
          <MenuItem value="all">All Statuses</MenuItem>
          {statuses.map((stat) => (
            <MenuItem key={stat} value={stat}>
              {stat}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Segmented Liquid Glass Device Switcher */}
      <Box
        sx={{
          ...glassPillWell,
          display: 'inline-flex',
          alignItems: 'center',
          p: '3px',
          borderRadius: '9999px',
          gap: 0.25,
          width: { xs: '100%', sm: 'auto' },
          justifyContent: 'space-between',
        }}
      >
        {devices.map((dev) => {
          const active = selectedDevice === dev.value;
          return (
            <Button
              key={dev.value}
              size="small"
              onClick={() => setSelectedDevice(dev.value)}
              sx={{
                minWidth: 0,
                px: 1.5,
                py: 0.55,
                flex: { xs: 1, sm: '0 0 auto' },
                fontSize: '0.78rem',
                fontWeight: active ? 700 : 500,
                color: active ? 'text.primary' : 'text.secondary',
                borderRadius: '9999px',
                background: active
                  ? 'linear-gradient(180deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.82) 100%)'
                  : 'transparent',
                boxShadow: active
                  ? '0 2px 8px rgba(15, 23, 42, 0.08), inset 0 1px 0 #ffffff'
                  : 'none',
                '&:hover': {
                  background: active ? 'rgba(255,255,255,0.96)' : 'rgba(255,255,255,0.4)',
                },
              }}
            >
              {dev.label}
            </Button>
          );
        })}
      </Box>

      <Box sx={{ flexGrow: 1, display: { xs: 'none', lg: 'block' } }} />

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.25,
          width: { xs: '100%', lg: 'auto' },
          justifyContent: 'space-between',
        }}
      >
        <Chip
          size="small"
          label={`${resultCount} of ${totalCount} orders`}
          className="tabular-nums"
          sx={{
            fontWeight: 600,
            fontSize: '0.75rem',
            color: 'text.secondary',
            background: 'rgba(255, 255, 255, 0.55)',
            border: '1px solid rgba(255, 255, 255, 0.8)',
          }}
        />

        <Button
          variant="outlined"
          size="small"
          disabled={!hasActiveFilters}
          startIcon={<RestartAltRoundedIcon sx={{ fontSize: 16 }} />}
          onClick={resetFilters}
          sx={{
            px: 1.75,
            py: 0.75,
            fontSize: '0.8rem',
            opacity: hasActiveFilters ? 1 : 0.55,
          }}
        >
          Reset
        </Button>
      </Box>
    </Box>
  );
};

export default FilterBar;
