import React from "react";
import Counter from "./components/Counter.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import { useSelector } from "react-redux";

const App = () => {
  const theme = useSelector((state) => state.theme.mode);

  const appStyle = {
    textAlign: "center",
    minHeight: "100vh",
    backgroundColor: theme === "light" ? "#f4f4f4" : "#333",
    color: theme === "light" ? "#000" : "#fff",
    transition: "all 0.3s ease",
    padding: "2rem",
  };

  return (
    <div style={appStyle}>
      <h1>Redux Toolkit Example</h1>
      <ThemeToggle />
      <Counter />
    </div>
  );
};

export default App;
