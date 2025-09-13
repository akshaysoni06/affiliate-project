import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="text-center">
      <h1 className="mb-4">Welcome to Affiliate Compare</h1>
      <p className="lead">
        Compare prices across top stores like Amazon, Flipkart, JioMart, and Blinkit. 
        Find the best deals instantly!
      </p>
      <Link to="/products" className="btn btn-primary m-2">Browse Products</Link>
      <Link to="/compare" className="btn btn-success m-2">Start Comparing</Link>
    </div>
  );
}

export default Home;
