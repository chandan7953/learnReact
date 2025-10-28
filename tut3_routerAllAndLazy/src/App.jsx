import React, { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";

// ✅ Lazy loading pages
const Home = lazy(() => import("./pages/Home.jsx"));
const About = lazy(() => import("./pages/About.jsx"));
const Posts = lazy(() => import("./pages/Posts.jsx"));
const PostDetail = lazy(() => import("./pages/PostDetail.jsx"));

const App = () => {
  return (
    <>
      <Navbar />
      <Suspense fallback={<h2 style={{ textAlign: "center" }}>Loading...</h2>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="about" element={<About />} />

          {/* ✅ Nested route example */}
          <Route path="posts" element={<Posts />}>
            <Route path=":postId" element={<PostDetail />} />
          </Route>

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Suspense>
    </>
  );
};

export default App;
