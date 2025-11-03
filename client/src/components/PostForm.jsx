import React, {useState} from "react";

function PostForm({onSubmit, user}) {
  // hook the post form
  const [form, setForm] = useState({title: "", body: ""});

  // set the edited post form to the inputed text
  const handleChange = (event) => {
    setForm({...form, [event.target.name]: event.target.value});
  };

  // create new post and reset post form
  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({...form, name: user.name});
    setForm({title: "", body: ""});
  };

  return (
    <div className="card mb-4">
      <div className="card-header">Create a New Post</div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Post Title</label>
            <input type="text" name="title" value={form.title} onChange={handleChange} className="form-control" required/>
          </div>

          <div className="mb-3">
            <label className="form-label">Post Content</label>
            <textarea name="body" value={form.body} onChange={handleChange} rows="7" className="form-control" required/>
          </div>

          <button type="submit" className="btn btn-primary"> Submit Post </button>
        </form>
      </div>
    </div>
  );
}

export default PostForm;