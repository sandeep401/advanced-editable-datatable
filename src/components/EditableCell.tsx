import { TextField, Stack, IconButton } from '@mui/material';

import SaveIcon from '@mui/icons-material/Save';
import CloseIcon from '@mui/icons-material/Close';

import { useEffect, useState } from 'react';

interface EditableCellProps {
  value: string | number;
  type?: 'text' | 'number';
  editing: boolean;
  onSave: (value: string | number) => void;
  onCancel: () => void;
}

export const EditableCell = ({
  value,
  type = 'text',
  editing,
  onSave,
  onCancel,
}: EditableCellProps) => {
  const [localValue, setLocalValue] = useState(value);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  if (!editing) {
    return <>{value}</>;
  }

  return (
    <Stack direction="row" spacing={1} alignItems="center">
      <TextField
        size="small"
        type={type}
        value={localValue}
        onChange={(e) =>
          setLocalValue(
            type === 'number' ? Number(e.target.value) : e.target.value
          )
        }
      />

      <IconButton
        size="small"
        color="success"
        onClick={() => onSave(localValue)}
      >
        <SaveIcon />
      </IconButton>

      <IconButton size="small" color="error" onClick={onCancel}>
        <CloseIcon />
      </IconButton>
    </Stack>
  );
};
