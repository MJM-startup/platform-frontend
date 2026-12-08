import React, { useState } from "react";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import SignIn from "./components/Signin";
import CreateAccountPage from "./components/CreateAccountPage";
import "./index.css";

const muiTheme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#3485C5", light: "#63B8E8" },
    background: { default: "#060E1A", paper: "#172538" },
    text: { primary: "#E8EEF5", secondary: "#9BAFC3" },
  },
  typography: {
    fontFamily: "Inter, system-ui, -apple-system, sans-serif",
  },
});

export default function App() {
  const [currentPage, setCurrentPage] = useState("signup");

  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      {currentPage === "signin" ? (
        <SignIn onSwitchToSignup={() => setCurrentPage("signup")} />
      ) : (
        <CreateAccountPage onSwitchToSignin={() => setCurrentPage("signin")} />
      )}
    </ThemeProvider>
  );
}
