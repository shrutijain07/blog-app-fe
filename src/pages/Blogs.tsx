import { Button, Pagination, TextField, Typography } from "@mui/material";
import Box from "@mui/material/Box";
import { useEffect, useState } from "react";
import fetchClient from "../api/fetchClient";

interface Blog {
  _id: string;
  title: string;
  body: string;
  coverImage: string;
  createdAt?: string;
  date?: string;
  author?: { name: string };
}

function Blogs() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 5;

  const fetchBlogs = async () => {
    try {
      const data = await fetchClient(
        `/blogs?page=${page}&limit=${limit}&search=${search}`,
        {
          method: "GET",
        },
      );
      setBlogs(data.blogs);
      setTotalPages(data.totalPages || 1);
    } catch (error) {
      console.error("Error fetching blogs:", error);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, [search, page]);

  const handlePageChange = (event: any, value: any) => {
    setPage(value);
  };

  const handleSearchChange = (e: any) => {
    setSearch(e.target.value);
    setPage(1);
  };

  return (
    <Box
      sx={{
        maxWidth: "1440px",
        width: "100%",
        mx: "auto",
        p: 2,
      }}
    >
      <Box
        sx={{
          mt: 4,
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
          minHeight: "100vh",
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
        </Box>
        <TextField
          label="Search"
          placeholder="Search for blogs"
          name="search"
          value={search}
          onChange={handleSearchChange}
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
            gap: 3,
            width: "100%",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {blogs.map((blog) => {
            const date = blog.createdAt
              ? new Date(blog.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })
              : "Unknown";

            return (
              <Box
                key={blog._id}
                sx={{
                  width: "100%",
                  maxWidth: "400px",
                  height: "auto",
                  minHeight: "380px",
                  borderRadius: "20px",
                  background: "aliceblue",
                  boxShadow: "1px 2px 8px #0050ff21",
                  p: 2,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transition: "transform 0.2s",
                  "&:hover": {
                    transform: "translateY(-5px)",
                  },
                }}
              >
                <Box>
                  <img
                    src={`${import.meta.env.VITE_IMAGE_URL}${blog.coverImage}`}
                    alt={blog.title}
                    style={{
                      width: "100%",
                      height: "160px",
                      objectFit: "cover",
                      borderRadius: "10px",
                    }}
                  />
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: "bold",
                      mt: 1.5,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                    }}
                  >
                    {blog.title}
                  </Typography>

                  {/* Added Author and Time */}
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ display: "block", mt: 0.5 }}
                  >
                    By {blog.author?.name || "Unknown"} • {date}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{
                      mt: 1.5,
                      color: "text.secondary",
                      display: "-webkit-box",
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                      whiteSpace: "pre-wrap",
                      wordBreak: "break-word",
                    }}
                  >
                    {blog.body}
                  </Typography>
                </Box>

                {/* Added Read More Button */}
                <Box
                  sx={{ mt: 2, display: "flex", justifyContent: "flex-end" }}
                  onClick={() => {
                    window.location.href = `/blogs/${blog._id}`;
                  }}
                >
                  <Button variant="outlined" size="small">
                    Read More
                  </Button>
                </Box>
              </Box>
            );
          })}
        </Box>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <Box
            sx={{
              mt: 5,
              mb: 3,
              display: "flex",
              justifyContent: "center",
              width: "100%",
            }}
          >
            <Pagination
              count={totalPages}
              page={page}
              onChange={handlePageChange}
              color="primary"
              size="large"
            />
          </Box>
        )}
      </Box>
    </Box>
  );
}

export default Blogs;
