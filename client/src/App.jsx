// Import react needed imports
import React, {useState, useEffect} from "react";
import {BrowserRouter , Routes, Route, Navigate, Link} from "react-router-dom";

// Import sign in/up pages and blog page
import SignUp from "./components/SignUp";
import SignIn from "./components/SignIn";
import Blog from "./components/Blog";

function App() {
  // set a variable for the current user
  const [user, setUser] = useState(null);
  // Sets up user to be saved to local storage
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  // Saves the uset to local storage
  const handleSignIn = (userData) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };
  // Removecs the user from local storage
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    // allows routing between pages
    <BrowserRouter>
      <div className="container py-4">
        <div className="mb-4 text-center">
          {user && (
            <div>
            {/* Sets up logout button if user is signed in */}
              <button onClick={handleLogout} className="btn btn-danger float-end">
                Log Out
              </button>
            </div>
          )}
        </div>

        <Routes>
          {/* Sets up routing between the signup, signin, and blog pages */}
          <Route path="/signup" element={<SignUp />} />
          <Route path="/signin" element={<SignIn onSignIn={handleSignIn}/>} />
          <Route
            path="/blog"
            element={user ? <Blog user={user} /> : <Navigate to="/signin"/>}
          />
        </Routes>
          {/* Sets up signin/signout buttons if not signed in*/}
          {!user && (
            <div className="mt-2">
              <Link to="/signup" className="btn btn-primary mx-2">
                Sign Up
              </Link>
              <Link to="/signin" className="btn btn-primary mx-2">
                Sign In
              </Link>
            </div>
          )}
      </div>
    </BrowserRouter>
  );
}

export default App;

// editing