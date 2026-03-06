import { Add, Delete, Edit, RemoveRedEye } from "@mui/icons-material";
import { Button, IconButton, TextField, Typography } from "@mui/material";
import Box from "@mui/material/Box";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import fetchClient from "../api/fetchClient";
import CreateBlogModal from "../modals/CreateBlogModal";
import DeleteModal from "../modals/DeleteBlogModal";
import EditBlogModal from "../modals/EditBlogModal";

function Dashboard() {
  const [blogs, setBlogs] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [editData, setEditData] = useState<any>(null);
  const [deleteData, setDeleteData] = useState<any>(null);

  const [search, setSearch] = useState("");
  const fetchBlogs = async () => {
    const data = await fetchClient(`/blogs/my/blogs?page=1&limit=5&search=${search}`, {
      method: "GET",
    });
    setBlogs(data.blogs);
  };

  useEffect(() => {
    fetchBlogs();
  }, [search]);

  const handleSubmit = async (formData: FormData) => {
    try {
      await fetchClient("/blogs/my/blogs", {
        method: "POST",
        body: formData,
      });
      fetchBlogs();
      setIsOpen(false);
    } catch (error) {
      console.error("Error creating blog:", error);
    }
  };

  const handleCreateBlog = () => {
    setIsOpen(true);
  };

  const handleEditBlog = (data: any) => {
    setIsEditOpen(true);
    setEditData(data);
  };

  const handleEditSubmit = async (id: string, blogData: any) => {
    try {
      await fetchClient(`/blogs/${id}`, {
        method: "PUT",
        body: JSON.stringify(blogData),
      });
      fetchBlogs();
      setIsEditOpen(false);
    } catch (error) {
      console.error("Error updating blog:", error);
    }
  };

  const handleDeleteBlog = (data: any) => {
    setIsDeleteOpen(true);
    setDeleteData(data);
  };

  const handleDeleteSubmit = async (id: string) => {
    try {
      await fetchClient(`/blogs/${id}`, {
        method: "DELETE",
      });
      fetchBlogs();
      setIsDeleteOpen(false);
    } catch (error) {
      console.error("Error deleting blog:", error);
    }
  };

  return (
    <Box
      // maxWidth="xl"
      sx={{
        maxWidth: "1440px",
        width: "100%",
        mx: "auto",
      }}
    >
      <Box
        sx={{
          mt: 4,
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
          height: "100vh",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <Typography variant="h4">Blogs Page</Typography>
          <Button
            variant="contained"
            color="primary"
            onClick={handleCreateBlog}
            startIcon={<Add />}
          >
            Create Blog
          </Button>
        </Box>
        <TextField
          label="Search"
          placeholder="Search for blogs"
          name="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{
            width: "100%",
            mt: 3,
          }}
        />
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            mt: 4,
            gap: 2,
            minWidth: "400px",
            width: "100%",
            flexWrap: "wrap",
          }}
        >
          {blogs.map((blog: any) => {
            return (
              <Box
                key={blog._id}
                sx={{
                  m: 2,
                  width: "400px",
                  height: "320px",
                  borderRadius: "20px",
                  background: "aliceblue",
                  boxShadow: "1px 2px 8px #0050ff21",
                  p: 2,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <Box sx={{ minHeight: "200px" }}>
                  <img
                    src={`${import.meta.env.VITE_IMAGE_URL}${blog.coverImage}`}
                    alt={blog.title}
                    style={{
                      width: "100%",
                      height: "140px",
                      objectFit: "cover",
                      borderRadius: "10px",
                    }}
                  />
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: "bold",
                      mt: 1,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {blog.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      mt: 1,
                      color: "text.secondary",
                      display: "-webkit-box",
                      WebkitLineClamp: 3, // 👈 show only 3 lines
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                      whiteSpace: "pre-wrap", // 👈 THIS preserves spacing & bullets
                      wordBreak: "break-word",
                    }}
                  >
                    {blog.body}
                  </Typography>
                </Box>
                <Box
                  sx={{ display: "flex", justifyContent: "flex-end", gap: 1 }}
                >
                  <IconButton
                    aria-label="view"
                    component={Link}
                    to={`/blogs/${blog._id}`}
                  >
                    <RemoveRedEye />
                  </IconButton>

                  <IconButton
                    aria-label="edit"
                    onClick={() => handleEditBlog(blog)}
                  >
                    <Edit />
                  </IconButton>

                  <IconButton
                    aria-label="delete"
                    onClick={() => handleDeleteBlog(blog)}
                  >
                    <Delete />
                  </IconButton>
                </Box>{" "}
              </Box>
            );
          })}
        </Box>
      </Box>
      <CreateBlogModal
        open={isOpen}
        onClose={() => setIsOpen(false)}
        onSubmit={handleSubmit}
      />
      <EditBlogModal
        open={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        data={editData}
        onSubmit={(blogData: any) => handleEditSubmit(editData._id, blogData)}
      />
      <DeleteModal
        open={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        data={deleteData}
        onSubmit={(id) => handleDeleteSubmit(id)}
      />
    </Box>
  );
}

export default Dashboard;
