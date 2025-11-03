import React, {useState} from "react";
import {useNavigate} from "react-router-dom";

function SignIn({onSignIn}) {
  // Set modifiable form and message
  const [form, setForm] = useState({user_id: "", password: ""});
  const [message, setMessage] = useState("");
  // Create a navigation variable
  const navigate = useNavigate();

  // Handle form change
  const handleChange = (event) => setForm({...form, [event.target.name]: event.target.value});

  // handle form submition
  const handleSubmit = async (event) => {
    // stop page reload
    event.preventDefault();
    try {
      // send post to backend API
      const res = await fetch("http://localhost:3000/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      // go to blog page if signin successful
      if (data.success) {
        onSignIn(data.user);
        navigate("/blog");
      } else {
        // set message to api response
        setMessage(data.message);
      }
    } catch {
      // set message to failed
      setMessage("Signin failed");
    }
  };

  return (
    <div className="card">
      <div className="card-header">Sign In</div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <label className="form-label">User ID</label>
          <input className="form-control mb-2" name="user_id" onChange={handleChange} required/>
          <label className="form-label">Password</label>
          <input className="form-control mb-2" type="password" name="password" onChange={handleChange} required/>
          <button className="btn btn-success">Sign In</button>
        </form>
        {message && <p className="mt-3">{message}</p>}
      </div>
    </div>
  );
}

export default SignIn;