import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-dark text-light py-3 mt-4">
      <div className="container d-flex justify-content-between align-items-center">
        <p className="mb-0">&copy; {new Date().getFullYear()} Affiliate Compare</p>
        <div>
          <Link className="text-light me-3" to="/privacy">
            Privacy Policy
          </Link>
          <Link className="text-light" to="/contact">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
