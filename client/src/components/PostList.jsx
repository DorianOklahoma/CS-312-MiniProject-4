import React, {useState} from "react";
import EditModal from "./EditModal";

function PostList({posts, onEdit, onDelete, user}) {
  // set edit post checker
  const [editingPost, setEditingPost] = useState(null);

  // check if there are posts
  if (posts.length === 0)
  {
    return <p>No posts yet!</p>;
  }

  return (
    <div>
      {/* Make each post with map */}
      {posts.map((post) => {
        // check if user is the owner of post
        const isOwner = post.user_id === user.user_id;
        // return each post
        return (
          <div key={post.id} className="card mb-3">
            <div className="card-body">
              <h5>{post.title}</h5>
              <p className="text-muted">
                Created by {post.name} on {post.date}
              </p>
              <p>{post.body}</p>

              {isOwner && (
                <div>
                  <button className="btn btn-warning me-2" onClick={() => setEditingPost(post)}> Edit </button>
                  <button className="btn btn-danger" onClick={() => onDelete(post.id)}> Delete </button>
                </div>
              )}
            </div>
          </div>
        );
      })}

      {/* Give each post their own modal for editing */}
      {editingPost && (
        <EditModal post={editingPost} onClose={() => setEditingPost(null)} onSave={onEdit}/>
      )}
    </div>
  );
}

export default PostList;