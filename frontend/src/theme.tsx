import { createTheme } from "@mui/material";

export const lightTheme = createTheme({
  palette: {
    mode: "light",
    background: { default: "#f4f6f8", paper: "#fff" },
  },
});

export const darkTheme = createTheme({
  palette: {
    mode: "dark",
    background: { default: "#111", paper: "#1a1a1a" },
  },
});