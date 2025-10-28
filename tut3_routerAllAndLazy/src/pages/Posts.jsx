import React from "react";
import { Link, Outlet } from "react-router-dom";
import { posts } from "../data";

const Posts = () => {
  return (
    <div style={{ textAlign: "center" }}>
      <h2>All Blog Posts</h2>
      {posts.map((post) => (
        <div key={post.id}>
          <Link
            to={`/posts/${post.id}`}
            style={{ color: "teal", textDecoration: "none" }}
          >
            {post.title}
          </Link>
        </div>
      ))}

      {/* ✅ Nested component (PostDetail) will render here */}
      <Outlet />
    </div>
  );
};

export default Posts;
