import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Link,
  Stack,
  Alert,
} from "@mui/material";
import { useState } from "react";
import fetchClient from "../api/fetchClient";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState<boolean>(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await fetchClient("/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!data.token) {
        throw new Error("Login Failed");
      }
      login(data.token, data.user);
      navigate("/blogs");
    } catch (error: any) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "grey.100",
        height: "100vh",
      }}
    >
      <Paper elevation={3} sx={{ width: "400px", p: 2 }}>
        <Typography variant="h5">Login</Typography>
        {error && <Alert severity="error" sx={{mt:2}}>{error}</Alert>}

        <form onSubmit={handleFormSubmit}>
          <TextField
            label="Email"
            name="email"
            value={email}
            fullWidth
            margin="normal"
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            type="password"
            label="Password"
            value={password}
            fullWidth
            margin="normal"
            onChange={(e) => setPassword(e.target.value)}
          />
          <Stack>
            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="primary"
              sx={{ mt: 2 }}
            >
              {loading ? "Logging in..." : "Login"}
            </Button>
            <Link
              href="/signup"
              sx={{
                textAlign: "center",
                mt: 1,
              }}
            >
              Signup
            </Link>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
}

export default Login;
