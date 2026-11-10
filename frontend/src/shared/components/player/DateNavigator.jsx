import React from 'react';
import dayjs from 'dayjs';
import { Box, IconButton, Tooltip, Typography } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { toDate } from './playerUtils';

const dayName = (value) => {
  const name = value && dayjs(value).isValid() ? dayjs(value).locale('ro').format('dddd') : '';
  return name.charAt(0).toUpperCase() + name.slice(1);
};

// Selector de dată (YYYY-MM-DD) cu săgeți pentru ziua anterioară/următoare și numele zilei deasupra casetei, centrat.
const DateNavigator = ({ value, onChange, label }) => {
  const shift = (delta) => onChange(dayjs(value).add(delta, 'day').format('YYYY-MM-DD'));

  return (
    <Box sx={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
      <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.2, mb: 0.25, minHeight: '1.2em' }}>
        {dayName(value)}
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
        <Tooltip title="Ziua anterioară">
          <IconButton aria-label="Ziua anterioară" onClick={() => shift(-1)}><ChevronLeftIcon /></IconButton>
        </Tooltip>
        <DatePicker
          label={label}
          value={toDate(value)}
          onChange={(next) => {
            if (next && next.isValid()) onChange(next.format('YYYY-MM-DD'));
          }}
          slotProps={{ textField: { size: 'small', sx: { width: 180 }, inputProps: { 'aria-label': label || 'Ziua afișată' } } }}
        />
        <Tooltip title="Ziua următoare">
          <IconButton aria-label="Ziua următoare" onClick={() => shift(1)}><ChevronRightIcon /></IconButton>
        </Tooltip>
      </Box>
    </Box>
  );
};

export default DateNavigator;
