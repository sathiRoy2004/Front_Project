import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import { alpha } from '@mui/material/styles';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';

const StatCard = ({ title, value, badge, comparisonText, icon, accentColor, tone = 'positive' }) => {
  const badgeBg =
    tone === 'positive'
      ? alpha('#0f766e', 0.1)
      : alpha(accentColor, 0.1);

  const badgeColor = tone === 'positive' ? '#0f766e' : accentColor;

  return (
    <Card
      sx={{
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        '&:hover': {
          transform: 'translateY(-3px)',
          background: 'linear-gradient(155deg, rgba(255, 255, 255, 0.82) 0%, rgba(255, 255, 255, 0.58) 100%)',
          boxShadow:
            '0 18px 36px -10px rgba(15, 23, 42, 0.1), 0 4px 10px -2px rgba(15, 23, 42, 0.05), inset 0 1px 0 #ffffff',
        },
      }}
    >
      <CardContent sx={{ p: { xs: 2.25, sm: 2.75 }, '&:last-child': { pb: { xs: 2.25, sm: 2.75 } } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography
            variant="caption"
            sx={{
              color: 'text.secondary',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              fontSize: '0.72rem',
            }}
          >
            {title}
          </Typography>
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: '12px',
              background: alpha(accentColor, 0.1),
              border: '1px solid rgba(255, 255, 255, 0.8)',
              boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.85)',
              color: accentColor,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {icon}
          </Box>
        </Box>

        <Typography
          variant="h4"
          className="tabular-nums"
          sx={{
            mb: 1.75,
            color: 'text.primary',
            fontSize: { xs: '1.65rem', sm: '1.9rem' },
            lineHeight: 1.15,
          }}
        >
          {value}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
          <Box
            className="tabular-nums"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.5,
              color: badgeColor,
              bgcolor: badgeBg,
              px: 1.1,
              py: 0.35,
              borderRadius: '9999px',
              fontSize: '0.75rem',
              fontWeight: 600,
            }}
          >
            {tone === 'positive' && <TrendingUpRoundedIcon sx={{ fontSize: 13 }} />}
            {badge}
          </Box>
          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
            {comparisonText}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default StatCard;
