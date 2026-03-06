import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import { useForm } from "react-hook-form";
import z from "zod";

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (formData: FormData) => void;
}
const blogSchema = z.object({
  title: z.string().min(1, "Title is required"),
  body: z.string().min(10, "Body must be at least 10 characters"),
  coverImage: z.any().optional(),
});

function CreateBlogModal({ open, onClose, onSubmit }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(blogSchema),
  });

  const handleClose = () => {
    onClose();
    reset();
  };
  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      disableScrollLock
      sx={{
        "& .MuiDialog-paper": {
          borderRadius: "20px",
          height: "70vh",
          display: "flex",
          flexDirection: "column",
          p: 2,
        },
      }}
    >
      <DialogTitle>Create New Blog</DialogTitle>
      <form
        onSubmit={handleSubmit((data) => {
          const formData = new FormData();
          formData.append("title", data.title);
          formData.append("body", data.body);

          if (data.coverImage?.[0]) {
            formData.append("coverImage", data.coverImage[0]);
          }

          onSubmit(formData as any);
        })}
      >
        <DialogContent
          sx={{
            flex: 1,
            overflowY: "auto",
          }}
        >
          <TextField
            label="Title"
            fullWidth
            margin="normal"
            {...register("title")}
            error={!!errors.title}
            helperText={errors.title?.message}
          />
          <TextField
            label="Body"
            fullWidth
            margin="normal"
            multiline
            minRows={6}
            placeholder={`Example:
• Point one
• Point two

Paragraph spacing will be preserved.`}
            {...register("body")}
            error={!!errors.body}
            helperText={errors.body?.message}
          />
          <TextField
            type="file"
            fullWidth
            margin="normal"
            inputProps={{ accept: "image/*" }}
            {...register("coverImage")}
          />
        </DialogContent>
        <DialogActions>
          <Button
            onClick={handleClose}
            variant="outlined"
            fullWidth
            color="info"
          >
            Cancel
          </Button>
          <Button type="submit" variant="contained" color="primary" fullWidth>
            Create Blog
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

export default CreateBlogModal;
