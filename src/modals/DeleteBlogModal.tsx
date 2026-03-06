import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";

interface Props {
  open: boolean;
  onClose: () => void;
  data?: { _id?: string; title?: string; body?: string } | null;
  onSubmit: (id: string) => Promise<void> | void;
}

export default function DeleteModal({ open, onClose, data, onSubmit }: Props) {
  const handleDelete = async () => {
    if (!data || !data._id) return;
    await onSubmit(data._id);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="xs"
      disableScrollLock   
      sx={{
        "& .MuiDialog-paper": {
          borderRadius: "12px",
          p: 2,
        },
      }}
    >
      <DialogTitle>Delete Blog</DialogTitle>
      <DialogContent>
        <Typography variant="body1" gutterBottom>
          Are you sure you want to delete this blog?
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} variant="outlined">
          Cancel
        </Button>
        <Button onClick={handleDelete} variant="contained" color="error">
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
}
