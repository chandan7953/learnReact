import React, { useContext } from "react";
import { ThemeContext } from "./context/ThemeProvider";
import ThemeToggle from "./components/ThemeToggle";

const App = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`app ${theme}`}>
      <h1>React Theme Switcher</h1>
      <p>This is a simple theme toggle using Context API.</p>
      <ThemeToggle />
    </div>
  );
};

export default App;
