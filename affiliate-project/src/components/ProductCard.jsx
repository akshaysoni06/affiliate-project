import React from "react";
import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function ProductCard({product}) {
  const cheapest = Object.values(product.prices).filter(Boolean).sort((a,b)=>a-b)[0] || "N/A";
  return (
    <Card className="product-card">
      <div style={{height:160,display:"flex",alignItems:"center",justifyContent:"center",background:"#fff"}}>
        <img src={product.image} alt={product.name} style={{maxHeight:140}}/>
      </div>
      <Card.Body>
        <Card.Title>{product.name}</Card.Title>
        <Card.Text className="text-muted">{product.category}</Card.Text>
        <div className="mb-2"><strong>From ₹{cheapest}</strong></div>
        <Button as={Link} to={`/product/${product.id}`} variant="primary">View Details</Button>
      </Card.Body>
    </Card>
  );
}
