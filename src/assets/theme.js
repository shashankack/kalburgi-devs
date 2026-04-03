import { createTheme } from "@mui/material";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1f4f3f",
    },
    secondary: {
      main: "#d7c9ad",
    },
    background: {
      default: "#f5f0e6",
      paper: "#fffaf2",
    },
    text: {
      primary: "#1f2a24",
      secondary: "#5f5446",
    },
  },
  typography: {
    fontFamily: '"Quicksand", sans-serif',
    h1: {
      fontFamily: '"Manrope", sans-serif',
      fontWeight: 600,
    },
    h2: {
      fontFamily: '"Manrope", sans-serif',
      fontWeight: 600,
    },
    h3: {
      fontFamily: '"Manrope", sans-serif',
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 4,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          background:
            "radial-gradient(circle at 10% 0%, #efe5d3 0%, #f5f0e6 46%, #f8f5ef 100%)",
          color: "#1f2a24",
          minHeight: "100vh",
        },
      },
    },
  },
});

export default theme;
