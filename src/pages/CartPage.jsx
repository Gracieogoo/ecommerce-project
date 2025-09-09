import React from 'react';
import { Container, ListGroup, Button } from 'react-bootstrap';
import { useCart, useProvider } from '../providers/cart';

const CartPage = () => {
    const {cart,  deleteOne} = useCart()
    const { count } = useProvider();

    const removeFromCart = (id) => deleteOne(id)

    return (
        <Container>
            <h3>Your Cart</h3>
            <ListGroup variant="flush">
                {cart.map(product => (
                    <ListGroup.Item>
                   {product.name} - ${product.price / 100}
                    <Button variant="danger" onClick={() => removeFromCart(product.id)} size="sm" className="float-end">Remove</Button>
                </ListGroup.Item>
                ))}
                <ListGroup.Item>
                    Total: {count}
                </ListGroup.Item>
            </ListGroup>
        </Container>
    );
};

export default CartPage;
