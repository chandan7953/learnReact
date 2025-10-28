import React from "react";

const UserCard = ({ user }) => {
  return (
    <div
      style={{
        display: "inline-block",
        padding: "20px",
        border: "2px solid teal",
        borderRadius: "10px",
        marginTop: "20px",
      }}
    >
      <h2>{user.name}</h2>
      <p>{user.role}</p>
    </div>
  );
};

export default UserCard;
