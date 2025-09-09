import React from 'react'
import {Link, useParams } from 'react-router-dom'
import { Container, Row, Col, Badge, Button } from "react-bootstrap"
import { fakeProducts } from './data'

export const Product = () => {
    const { id } = useParams()
    const product = fakeProducts.find((p) => p.id === id)
    console.log("params", id)
    
    if (!product) {
        return (
            <Container>
                <h1>Product not found</h1>
            </Container>
        )
    }
   
    return (
        <>
            <Container className='my-5'>
                <Row>
                    <Col md={6}>
                        <img src={product.image} alt={product.name} className='img-fluid' />
                    </Col>
                    <Col md={6} className='d-flex flex-column justify-content-center'>
                        <h2>{product.name}</h2>
                        <h4 className="text-success">${(product.price / 100).toFixed(2)}</h4>
                        <p>{product.description}</p>
                        <Badge bg="secondary">{product.category}</Badge>
                        <h3>${(product.price / 100).toFixed(2)}</h3>
                        <Button variant="primary" className="mt-3 align-self-start">
                            Buy Now
                        </Button>
                    </Col>
                </Row>
            </Container>
        </>
    )
}