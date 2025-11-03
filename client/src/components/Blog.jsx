import React, {useState, useEffect} from "react";
import PostForm from "./PostForm";
import PostList from "./PostList";

function Blog({user}) {
  // Create post array
  const [posts, setPosts] = useState([]);

  // gets all the posts
  useEffect(() => {fetch("http://localhost:3000/posts").then((res) => res.json()).then(setPosts);}, []);

  // function to add a post to post list
  const addPost = async (post) => {
    const res = await fetch("http://localhost:3000/posts", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({...post, user_id: user.user_id, name: user.name}),
    });
    const newPost = await res.json();
    // puts new post to top of post list
    setPosts([newPost, ...posts]);
  };

  // function to edit posts
  const editPost = async (id, updatedPost) => {
    const res = await fetch(`http://localhost:3000/posts/${id}`, {
      method: "PUT",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({...updatedPost, user_id: user.user_id}),
    });
    const newPost = await res.json();
    // save that edited post
    setPosts(posts.map((post) => (post.id === id ? newPost : post)));
  };

  // function to delete posts
  const deletePost = async (id) => {
    await fetch(`http://localhost:3000/posts/${id}`, {
      method: "DELETE",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({user_id: user.user_id}),
    });

    // filter out that posts and save the new post list
    setPosts(posts.filter((post) => post.id !== id));
  };

  return (
    // render post form and post list
    <div>
      <h2 className="mb-4 text-center">Blogs of Things</h2>
      <PostForm onSubmit={addPost} user={user}/>
      <PostList posts={posts} onEdit={editPost} onDelete={deletePost} user={user}/>
    </div>
  );
}

export default Blog;