
import React, { useState } from "react";
import { toast } from "react-toastify";
import { createPost } from "../api";

function PostForm(){

  const [title, setTitle] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try{

      const data = await createPost(title);

      toast.success("Post created successfully!");
      setTitle("");

    }catch(error){

      toast.error(error.message);

    }
  };

  return(
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter post title"
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
      />

      <button type="submit">Create Post</button>
    </form>
  )
}

export default PostForm;
