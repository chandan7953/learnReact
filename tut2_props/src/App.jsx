import React from "react";
import UserCard from "./UserCard.jsx";

const App = () => {
  const user = {
    name: "Chandan Singh",
    role: "MERN Stack Developer",
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>User Profile</h1>
      <UserCard user={user} />
    </div>
  );
};

export default App;
