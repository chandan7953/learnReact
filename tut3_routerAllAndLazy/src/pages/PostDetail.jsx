import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { posts } from "../data";

const PostDetail = () => {
  const { postId } = useParams();
  const navigate = useNavigate();
  const post = posts.find((p) => p.id === Number(postId));

  if (!post) {
    return <h3 style={{ color: "red" }}>Post not found</h3>;
  }

  const handleBack = () => navigate(-1); // go back
  const handleNext = () => {
    const nextId = Number(postId) + 1;
    if (posts.find((p) => p.id === nextId)) navigate(`/posts/${nextId}`);
  };

  return (
    <div style={{ marginTop: "30px" }}>
      <h3>{post.title}</h3>
      <p>{post.content}</p>
      <button onClick={handleBack}>⬅ Back</button>
      <button onClick={handleNext} style={{ marginLeft: "10px" }}>
        Next ➡
      </button>
    </div>
  );
};

export default PostDetail;
