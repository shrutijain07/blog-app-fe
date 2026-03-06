import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import z from "zod";

interface Props {
  open: boolean;
  onClose: () => void;
  data: any;
  onSubmit: (blog: { title: string; body: string }) => void;
}
const blogSchema = z.object({
  title: z.string().min(1, "Title is required"),
  body: z
    .string()
    .min(10, "Body must be at least 10 characters")
});
function EditBlogModal({ open, onClose, data, onSubmit }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(blogSchema),
    defaultValues:{
        title:"",
        body:"",
    }
  });

  useEffect(() => {
    if (data) {
      reset({
        title: data.title,
        body: data.body,
      });
    }
  }, [data, reset]);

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
          p: 2,
          borderRadius: "20px",
        },
      }}
    >
      <DialogTitle>Edit Blog</DialogTitle>
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogContent>
          <TextField
            label="Title"
            fullWidth
            margin="normal"
            {...register("title")}
            error={!!errors.title}
            helperText={errors.title?.message}
          >
            Title
          </TextField>
          <TextField
            label="Body"
            fullWidth
            margin="normal"
            multiline
            {...register("body")}
            error={!!errors.body}
            helperText={errors.body?.message}
            sx={{height:"200px"}}
          >
            Body
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button variant="outlined" fullWidth onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="contained" type="submit" fullWidth>
            Save
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

export default EditBlogModal;
