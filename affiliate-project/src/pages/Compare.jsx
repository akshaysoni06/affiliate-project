import React, { useState } from "react";
import { Card, Button, Form } from "react-bootstrap";
import products from "../data/products";

function Compare() {
  const [selectedProducts, setSelectedProducts] = useState([]);

  const handleSelect = (event) => {
    const productId = parseInt(event.target.value);
    if (!selectedProducts.includes(productId) && selectedProducts.length < 4) {
      setSelectedProducts([...selectedProducts, productId]);
    }
  };

  const handleRemove = (id) => {
    setSelectedProducts(selectedProducts.filter((pid) => pid !== id));
  };

  const comparedProducts = products.filter((p) =>
    selectedProducts.includes(p.id)
  );

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Compare Products</h2>

      {/* Product Selection Dropdown */}
      <Form.Select
        onChange={handleSelect}
        className="mb-4"
        aria-label="Select product to compare"
      >
        <option>Select a product</option>
        {products.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name}
          </option>
        ))}
      </Form.Select>

      {/* Comparison Grid */}
      {comparedProducts.length > 0 ? (
        <div className="row">
          {comparedProducts.map((product) => (
            <div key={product.id} className="col-md-4 mb-4">
              <Card className="h-100 shadow-sm">
                <Card.Img
                  variant="top"
                  src={product.image}
                  alt={product.name}
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <Card.Body>
                  <Card.Title>{product.name}</Card.Title>
                  <Card.Text>{product.description}</Card.Text>
                  <h5 className="text-success">{product.price}</h5>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleRemove(product.id)}
                    className="mt-2"
                  >
                    Remove
                  </Button>
                </Card.Body>
              </Card>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-muted">Select up to 4 products to compare.</p>
      )}
    </div>
  );
}

export default Compare;
