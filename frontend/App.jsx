
import React from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import PostForm from "./components/PostForm";

function App() {
  return (
    <div style={{padding:"40px"}}>
      <h1>Post Dashboard</h1>
      <PostForm />
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default App;
