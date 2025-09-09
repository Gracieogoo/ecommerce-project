import React from 'react';
import { useParams } from 'react-router-dom';
import { Button, Card, Container } from 'react-bootstrap';
import {useCart} from "../providers/cart"
import { fakeProducts } from './data';

const ProductDetails = () => {
  const { id } = useParams();
  const product = fakeProducts.find(item => item.id === id);
  const { addToCart, ...state } = useCart();

  const addToStateCart = () => { 
    addToCart(product);
   }

  return (
    <Container>
      <Card>
        <Card.Img variant="top" src={product.image} />
        <Card.Body>
          <Card.Title>{product.name}</Card.Title>
          <Card.Text>Price: ${product.price / 100}</Card.Text>
          <Card.Text>{product.description}</Card.Text>
          <Button variant="success" onClick={addToStateCart}>Add to Cart</Button>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default ProductDetails;
