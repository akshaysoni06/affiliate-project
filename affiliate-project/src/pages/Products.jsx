import React from "react";
import { Link } from "react-router-dom";
import { Card, Button } from "react-bootstrap";
import products from "../data/products";

function Products() {
  return (
    <div className="container">
      <h2 className="mb-4">Our Products</h2>
      <div className="row">
        {products.map((product) => (
          <div className="col-md-3 mb-4" key={product.id}>
            <Card className="h-100 shadow-sm">
              <Card.Img
                variant="top"
                src={product.image}
                alt={product.name}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title>{product.name}</Card.Title>
                <Card.Text className="fw-bold">₹{product.price}</Card.Text>
                <div className="mt-auto d-flex justify-content-between">
                  <Link to={`/products/${product.id}`}>
                    <Button variant="primary" size="sm">
                      Details
                    </Button>
                  </Link>
                  <Link to="/compare" state={{ product }}>
                    <Button variant="success" size="sm">
                      Compare
                    </Button>
                  </Link>
                </div>
              </Card.Body>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
