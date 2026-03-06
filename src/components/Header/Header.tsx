import { AppBar, Box, Button, Typography } from "@mui/material";
import { useAuth } from "../../auth/AuthContext";
import { useNavigate } from "react-router-dom";
import styles from "./Header.module.css";

function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate("/blogs");
  };
  return (
    <AppBar
      className={styles.header}
      sx={{
        position: "sticky",
        maxHeight: "70px",
        py: 2,
        backgroundColor: "hotpink",
      }}
    >
      <Box
        sx={{
          maxWidth: "1440px",
          width: "100%",
          mx: "auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography
          variant="h5"
          color="white"
          fontWeight="500"
          sx={{ cursor: "pointer" }}
          onClick={() => navigate("/")}
        >
          <i>WriteHub</i>
        </Typography>
        <Box>
          {!user ? (
            <Box sx={{ display: "flex", gap: 2 }}>
              <Button color="warning" variant="contained" onClick={() => navigate("/login")}>
                Login
              </Button>
            </Box>
          ) : (
            <Button color="warning" variant="contained" onClick={handleLogout}>
              Logout
            </Button>
          )}
        </Box>
      </Box>
    </AppBar>
  );
}

export default Header;
