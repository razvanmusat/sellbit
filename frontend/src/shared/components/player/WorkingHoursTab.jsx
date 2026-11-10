import React from 'react';
import { Alert, Box, Button, Checkbox, Divider, FormControlLabel, IconButton, Paper, Stack, TextField, Tooltip, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import FilePickerField from './FilePickerField';
import SortableList from './SortableList';
import InfoButton from './InfoButton';
import { HOURS_INFO } from './tabInfo';
import { pickerChange, toTime } from './playerUtils';
import { DAY_NAMES } from '../../hooks/usePlayer';

const WorkingHoursTab = ({ program, library, onChangeDay, onAddStop, onUpdateStop, onRemoveStop, onMoveStop }) => (
  <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} alignItems="flex-start">
    <Box sx={{ flex: { md: '0 0 30%' }, minWidth: 0, width: { xs: '100%', md: 'auto' } }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'minmax(110px, 1.1fr) 1fr 1fr', columnGap: 1, rowGap: 1, alignItems: 'center' }}>
        <Box sx={{ gridColumn: '1 / 3' }}>
          <Typography variant="subtitle1" fontWeight={700}>Program de lucru</Typography>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <InfoButton info={HOURS_INFO} />
        </Box>
        {program.schedule.map((row) => (
          <React.Fragment key={row.day}>
            <FormControlLabel
              sx={{ m: 0 }}
              label={DAY_NAMES[row.day]}
              control={(
                <Checkbox
                  checked={row.enabled}
                  onChange={(event) => onChangeDay(row.day, { enabled: event.target.checked })}
                />
              )}
            />
            <TimePicker
              label="Deschidere"
              ampm={false}
              disabled={!row.enabled}
              value={toTime(row.open)}
              onChange={pickerChange('HH:mm', (value) => onChangeDay(row.day, { open: value }))}
              slotProps={{ textField: { size: 'small', sx: { width: '100%' } } }}
            />
            <TimePicker
              label="Închidere"
              ampm={false}
              disabled={!row.enabled}
              value={toTime(row.close)}
              onChange={pickerChange('HH:mm', (value) => onChangeDay(row.day, { close: value }))}
              slotProps={{ textField: { size: 'small', sx: { width: '100%' } } }}
            />
            {row.enabled && row.open && row.close && row.close < row.open && (
              <Typography variant="caption" color="text.secondary" sx={{ gridColumn: '2 / 4' }}>se închide a doua zi</Typography>
            )}
          </React.Fragment>
        ))}
      </Box>
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
        Zilele bifate sunt zile de lucru, fiecare cu orele ei; o zi nebifată e închisă. În timpul programului rulează clipurile implicite;
        la închidere playerul se oprește; în afara programului, Play, Pauză și Stop se folosesc doar manual.
      </Typography>
    </Box>

    <Divider orientation="vertical" flexItem sx={{ display: { xs: 'none', md: 'block' } }} />

    <Box sx={{ flex: 1, minWidth: 0, width: { xs: '100%', md: 'auto' } }}>
      <Stack direction="row" alignItems="center" sx={{ mb: 1 }}>
        <Typography variant="subtitle1" fontWeight={700} sx={{ flex: 1 }}>Poze fundal</Typography>
        <Button size="small" startIcon={<AddIcon />} onClick={onAddStop}>Adaugă poză</Button>
      </Stack>
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1.5 }}>
        Apar doar în timpul programului de lucru, când nu rulează niciun video implicit și niciun video de petrecere,
        și după apăsarea butonului Stop. O singură poză rămâne pe ecran permanent; cu mai multe, se schimbă între ele
        în ordinea de mai jos, în buclă, după secundele fiecăreia (gol = 10 secunde).
      </Typography>
      {program.stopImages.length === 0 ? (
        <Alert severity="info">Nicio poză de fundal. Apasă „Adaugă poză”.</Alert>
      ) : (
        <SortableList
          items={program.stopImages}
          getKey={(item) => item.id}
          onMove={onMoveStop}
          renderItem={(item, index, handle) => (
            <Paper variant="outlined" sx={{ p: 1.5 }}>
              <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" alignItems="center">
                {handle}
                <Typography variant="body2" color="text.secondary" sx={{ minWidth: 20 }}>{`${index + 1}.`}</Typography>
                <FilePickerField
                  label="Poză"
                  value={item.file}
                  library={library}
                  imagesOnly
                  onChange={(value) => onUpdateStop(index, { file: value })}
                />
                {program.stopImages.length > 1 && (
                  <TextField
                    size="small"
                    type="number"
                    label="Secunde pe ecran"
                    value={item.seconds}
                    onChange={(event) => onUpdateStop(index, { seconds: event.target.value })}
                    slotProps={{ htmlInput: { min: 1, step: 1 } }}
                    sx={{ width: 160 }}
                  />
                )}
                <Tooltip title="Scoate">
                  <IconButton color="error" aria-label="Scoate poza" onClick={() => onRemoveStop(index)}><DeleteIcon /></IconButton>
                </Tooltip>
              </Stack>
            </Paper>
          )}
        />
      )}
    </Box>
  </Stack>
);

export default WorkingHoursTab;
