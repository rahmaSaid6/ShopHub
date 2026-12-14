import React from "react";
import { Card, CardBody, CardTitle, CardText, Button } from "reactstrap";
import { Link } from "react-router-dom";
import { FaImage } from "react-icons/fa";

// one product box (Product 1 / Description of product)
const ProductCard = ({ product, onAddToCart, isAdmin }) => {
  return (
    <Card className="product-card h-100">
      {product.image ? (
        <img
          src={"http://localhost:3001/uploads/" + product.image}
          alt={product.name}
          className="product-img"
        />
      ) : (
        <div className="product-img no-img"><FaImage /></div>
      )}
      <CardBody>
        <CardTitle tag="h5">{product.name}</CardTitle>
        <CardText>{product.description}</CardText>
        <CardText>
          <strong>{product.finalPrice.toFixed(3)} OMR</strong>
          {product.discount > 0 && <span className="discount"> (-{product.discount}%)</span>}
        </CardText>
        <CardText className="small">
          {product.category} - {product.condition} -{" "}
          {product.inStock ? product.quantity + " in stock" : "Out of stock"}
        </CardText>
        <Button
          size="sm"
          className="btn-cyan me-2"
          disabled={!product.inStock}
          onClick={() => onAddToCart(product)}
        >
          Add to cart
        </Button>
        {isAdmin && (
          <Link to={"/edit-product/" + product._id} className="btn btn-sm btn-outline-secondary">
            Edit
          </Link>
        )}
      </CardBody>
    </Card>
  );
};

export default ProductCard;
