import React, { useState } from 'react';
import {
  Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, Typography,
} from '@mui/material';
import FilePickerField from './FilePickerField';
import SortableList from './SortableList';
import DateNavigator from './DateNavigator';
import { moveItem } from '../../hooks/usePlayer';

// Fiecare rând de fișier are un id propriu (cheie React și țintă la drag & drop).
let rowCounter = 0;
const newRow = () => {
  rowCounter += 1;
  return { id: `new-${rowCounter}`, file: '', imageMinutes: '' };
};

// Modală „Adaugă petrecere”: ziua și fișierele ei. Petrecerea rulează doar manual, din „Pornește acum”.
// Petrecerea se adaugă în program (se salvează apoi cu „Salvează și aplică”).
const AddPartyDialog = ({ onClose, onAdd, defaultDate, library, filesByName }) => {
  const [date, setDate] = useState(defaultDate);
  const [files, setFiles] = useState(() => [newRow()]);

  const isImage = (fileName) => !!filesByName.get(fileName)?.image;
  const valid = !!date && files.length > 0 && files.every((item) => item.file);

  const updateFile = (index, patch) => setFiles((prev) => prev.map((item, i) => (i === index ? { ...item, ...patch } : item)));

  const submit = () => {
    if (!valid) return;
    onAdd({ date, files: files.map(({ file, imageMinutes }) => ({ file, imageMinutes })) });
    onClose();
  };

  return (
    <Dialog open onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>Adaugă petrecere</DialogTitle>
      <DialogContent dividers>
        <Stack spacing={2.5}>
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <DateNavigator label="Ziua" value={date} onChange={setDate} />
          </Box>

          <Box>
            <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1 }}>Fișiere</Typography>
            <SortableList
              items={files}
              getKey={(item) => item.id}
              onMove={(from, to) => setFiles((prev) => moveItem(prev, from, to))}
              renderItem={(item, index, handle) => (
                <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" alignItems="center">
                  {handle}
                  <Typography variant="body2" color="text.secondary" sx={{ minWidth: 20 }}>{`${index + 1}.`}</Typography>
                  <FilePickerField
                    label="Fișier"
                    value={item.file}
                    library={library}
                    onChange={(value) => updateFile(index, { file: value })}
                    onAdd={() => setFiles((prev) => [...prev, newRow()])}
                    onRemove={() => setFiles((prev) => prev.filter((_, i) => i !== index))}
                    removeDisabled={files.length === 1}
                    removeTitle={files.length === 1 ? 'Petrecerea trebuie să aibă cel puțin un fișier' : 'Scoate fișierul'}
                  />
                  {isImage(item.file) && (
                    <TextField
                      size="small"
                      type="number"
                      label="Minute pe ecran"
                      value={item.imageMinutes}
                      onChange={(event) => updateFile(index, { imageMinutes: event.target.value })}
                      slotProps={{ htmlInput: { min: 0, step: 'any' } }}
                      sx={{ width: 150 }}
                    />
                  )}
                </Stack>
              )}
            />
          </Box>
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="inherit">Anulează</Button>
        <Button onClick={submit} variant="contained" disabled={!valid}>Adaugă</Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddPartyDialog;
