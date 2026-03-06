import {
  Box,
  Button,
  Container,
  Divider,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import fetchClient from "../api/fetchClient";
import { ArrowLeft } from "@mui/icons-material";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import avatar from "../assets/avatar.webp";

const comment = z.object({
  content: z.string().min(1, "Content is required"),
});
function BlogDetail() {
  const { id } = useParams();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset: commentReset,
  } = useForm({
    resolver: zodResolver(comment),
  });

  const [blog, setBlog] = React.useState<any>(null);
  const [comments, setComments] = React.useState<any[]>([]);
  useEffect(() => {
    fetchBlogDetail();
  }, []);

  // fetch blog detail
  const fetchBlogDetail = async () => {
    const blogId = id;
    fetchClient(`/blogs/${blogId}`, {
      method: "GET",
    })
      .then((data) => {
        setBlog(data.blog);
        setComments(data.comments);
      })
      .catch((err) => {
        console.error("Error fetching blog details:", err);
      });
  };

  // Add comment on Blog
  const handleCommentOnBlog = async (data: any) => {
    try {
      await fetchClient(`/blogs/${id}/comment`, {
        method: "POST",
        body: JSON.stringify(data),
      });
      commentReset();
      fetchBlogDetail();
    } catch (error) {
      console.error("Error creating comment:", error);
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Link
        to="/blogs"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 4,
          marginBottom: 16,
        }}
      >
        <ArrowLeft />
        Back
      </Link>
      {blog && (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <Typography variant="h5" sx={{ fontWeight: "bold" }}>
            {blog.title}
          </Typography>{" "}
          {blog.coverImage && (
            <img
              src={`${import.meta.env.VITE_IMAGE_URL}${blog.coverImage}`}
              alt={blog.title}
              style={{
                width: "100%",
                height: "450px",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            />
          )}
          <Typography
            variant="subtitle1"
            sx={{
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
            }}
          >
            {blog.body}
          </Typography>
        </Box>
      )}
      <Divider sx={{ my: 3 }} />
      <Typography variant="h5" sx={{ fontWeight: "bold" }}>
        Comments ({comments.length})
      </Typography>{" "}
      <form onSubmit={handleSubmit(handleCommentOnBlog)}>
        <TextField
          label="Add a comment..."
          fullWidth
          margin="normal"
          {...register("content")}
          error={!!errors.content}
          helperText={errors.content?.message}
        />
        <Button type="submit" variant="contained" sx={{ mt: 1 }}>
          Add
        </Button>
      </form>
      {comments.length === 0 ? (
        <Typography variant="body1" color="text.secondary" sx={{ my: 2, textAlign: "center" }}>
          No comments yet.
        </Typography>
      ) : (
        comments.map((comment: any) => (
          <Stack
            key={comment._id}
            sx={{
              flexDirection: "row",
              gap: 1,
              my: 4,
            }}
          >
            <img
              src={avatar}
              alt="Avatar"
              style={{ width: 40, height: 40, borderRadius: "50%" }}
            />
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: "bold" }}>
                {comment.createdBy.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {comment.content}
              </Typography>
            </Box>
          </Stack>
        ))
      )}
    </Container>
  );
}

export default BlogDetail;
