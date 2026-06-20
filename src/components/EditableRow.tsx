import { IconButton, TableCell, TableRow } from '@mui/material';

import EditIcon from '@mui/icons-material/Edit';
import UndoIcon from '@mui/icons-material/Undo';

import { memo, useState } from 'react';

import type { Employee } from '../types/employee';
import { EditableCell } from './EditableCell';

interface Props {
  row: Employee;
  onUpdate: (id: number, row: Employee) => void;
  onUndo: (id: number) => void;
}

const EditableRowComponent = ({ row, onUpdate, onUndo }: Props) => {
  const [editing, setEditing] = useState(false);

  const [draft, setDraft] = useState(row);

  const saveField = (field: keyof Employee, value: string | number) => {
    const updated = {
      ...draft,
      [field]: value,
    };

    setDraft(updated);

    onUpdate(row.id, updated);

    setEditing(false);
  };

  return (
    <TableRow hover>
      <TableCell>{row.id}</TableCell>

      <TableCell>
        <EditableCell
          value={draft.name}
          editing={editing}
          onSave={(value) => saveField('name', value)}
          onCancel={() => setEditing(false)}
        />
      </TableCell>

      <TableCell>
        <EditableCell
          value={draft.email}
          editing={editing}
          onSave={(value) => saveField('email', value)}
          onCancel={() => setEditing(false)}
        />
      </TableCell>

      <TableCell>
        <EditableCell
          value={draft.salary}
          type="number"
          editing={editing}
          onSave={(value) => saveField('salary', Number(value))}
          onCancel={() => setEditing(false)}
        />
      </TableCell>

      <TableCell>
        <EditableCell
          value={draft.quantity}
          type="number"
          editing={editing}
          onSave={(value) => saveField('quantity', Number(value))}
          onCancel={() => setEditing(false)}
        />
      </TableCell>

      <TableCell>
        <IconButton onClick={() => setEditing(true)}>
          <EditIcon />
        </IconButton>

        <IconButton color="warning" onClick={() => onUndo(row.id)}>
          <UndoIcon />
        </IconButton>
      </TableCell>
    </TableRow>
  );
};

export const EditableRow = memo(EditableRowComponent);
