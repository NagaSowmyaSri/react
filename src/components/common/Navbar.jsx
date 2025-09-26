import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  // For now, we assume user is not logged in
  const isLoggedIn = false;

  return (
    <nav className="bg-primary text-white d-flex justify-content-between align-items-center p-3">
      <div>
        <Link to="/" className="text-white text-decoration-none h4">
          MyApp
        </Link>
      </div>
      <div>
        {isLoggedIn ? (
          <Link to="/dashboard" className="btn btn-light me-2">
            Dashboard
          </Link>
        ) : (
          <>
            <Link to="/login" className="btn btn-light me-2">
              Login
            </Link>
            <Link to="/signup" className="btn btn-light">
              Signup
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
