import { Button, Stack } from '@mui/material';

import DownloadIcon from '@mui/icons-material/Download';
import SaveIcon from '@mui/icons-material/Save';

interface Props {
  onExport: () => void;
  onSaveAll: () => void;
}

export const Toolbar = ({ onExport, onSaveAll }: Props) => {
  return (
    <Stack direction="row" spacing={2} mb={2}>
      <Button
        startIcon={<DownloadIcon />}
        variant="outlined"
        onClick={onExport}
      >
        Export CSV
      </Button>

      <Button startIcon={<SaveIcon />} variant="contained" onClick={onSaveAll}>
        Save Changes
      </Button>
    </Stack>
  );
};
