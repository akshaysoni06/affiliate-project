import React from "react";
import { useParams, Link } from "react-router-dom";
import { Card, Button } from "react-bootstrap";

const dummyProducts = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    description: "Apple iPhone 15 Pro with A17 Pro chip.",
    price: "₹1,20,000",
    image: "https://via.placeholder.com/400x300",
    stores: [
      { name: "Amazon", price: "₹1,18,999", url: "#" },
      { name: "Flipkart", price: "₹1,19,499", url: "#" },
      { name: "JioMart", price: "₹1,20,000", url: "#" },
    ],
  },
  {
    id: 2,
    name: "Samsung Galaxy S24",
    description: "Samsung Galaxy S24 with Snapdragon 8 Gen 3.",
    price: "₹95,000",
    image: "https://via.placeholder.com/400x300",
    stores: [
      { name: "Amazon", price: "₹94,500", url: "#" },
      { name: "Flipkart", price: "₹94,999", url: "#" },
      { name: "Blinkit", price: "₹95,000", url: "#" },
    ],
  },
];

function ProductDetails() {
  const { id } = useParams();
  const product = dummyProducts.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="container mt-5">
        <h2>Product not found</h2>
        <Link to="/" className="btn btn-primary mt-3">
          Go Back
        </Link>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <Card className="shadow-lg">
        <Card.Img
          variant="top"
          src={product.image}
          alt={product.name}
          style={{ maxHeight: "400px", objectFit: "cover" }}
        />
        <Card.Body>
          <Card.Title>{product.name}</Card.Title>
          <Card.Text>{product.description}</Card.Text>
          <h4 className="text-success">{product.price}</h4>

          <h5 className="mt-4">Available on:</h5>
          <ul className="list-group">
            {product.stores.map((store, index) => (
              <li
                key={index}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                {store.name}
                <span>
                  <strong>{store.price}</strong>
                  <Button
                    variant="outline-primary"
                    size="sm"
                    className="ms-3"
                    href={store.url}
                  >
                    Buy Now
                  </Button>
                </span>
              </li>
            ))}
          </ul>
        </Card.Body>
      </Card>

      <Link to="/" className="btn btn-secondary mt-4">
        Back to Products
      </Link>
    </div>
  );
}

export default ProductDetails;
