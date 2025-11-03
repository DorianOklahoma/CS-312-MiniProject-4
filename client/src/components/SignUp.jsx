import React, {useState} from "react";

function SignUp() {
  // sets variables for the form and the message relating to signup success
  const [form, setForm] = useState({user_id: "", password: "", name: ""});
  const [message, setMessage] = useState("");

  // Handle a form change to be consistant to what is typed
  const handleChange = (event) => {
    setForm({...form, [event.target.name]: event.target.value});
  };

  // Handle a submit
  const handleSubmit = async (event) => {
    // stop page reload
    event.preventDefault();
    // reset reponse message
    setMessage("");

    try {
      // Send a post message to the backend api
      const res = await fetch("http://localhost:3000/signup", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(form),
      });

      // set message to the response
      const data = await res.json();
      setMessage(data.message);
    } catch (err) {
      // If there's an error, set message to failed
      setMessage("Signup failed");
    }
  };

  return (
    <div className="card">
      <div className="card-header">Sign Up</div>
      <div className="card-body">
        {/* Set up the submition form */}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">User ID</label>
            <input type="text" name="user_id" value={form.user_id} onChange={handleChange} className="form-control" required/>
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input type="password" name="password" value={form.password} onChange={handleChange} className="form-control" required/>
          </div>

          <div className="mb-3">
            <label className="form-label">Name</label>
            <input type="text" name="name" value={form.name} onChange={handleChange} className="form-control" required/>
          </div>

          <button type="submit" className="btn btn-primary">Sign Up</button>
        </form>

        {/* Show the massage received */}
        {message && <p className="mt-3">{message}</p>}
      </div>
    </div>
  );
}

export default SignUp;