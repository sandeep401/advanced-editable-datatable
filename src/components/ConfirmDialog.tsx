import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from '@mui/material';

interface Props {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDialog = ({ open, onConfirm, onCancel }: Props) => {
  return (
    <Dialog open={open}>
      <DialogTitle>Unsaved Changes</DialogTitle>

      <DialogContent>You have unsaved changes. Continue?</DialogContent>

      <DialogActions>
        <Button onClick={onCancel}>Stay</Button>

        <Button color="error" onClick={onConfirm}>
          Leave
        </Button>
      </DialogActions>
    </Dialog>
  );
};
