import React from 'react'
import {useNavigate} from 'react-router-dom'
import { Badge, Card, Col, Container, Row } from 'react-bootstrap'
import {fakeProducts} from './data'

export const Products = () => {
    const navigate = useNavigate();

    return (
        <Container>
            <div><h1>All Products</h1></div>
           

           <Row>
             {fakeProducts.map(({ id,
                name,
                price,
                image,
                colors,
                company,
                description,
                category,
                shipping,
                featured }, index) => (
                 <Col sm={12} md={6} lg={4} key={index}>
                    <Card key={id} onClick={() => navigate(`/products/${id}`)} style={{ cursor: "pointer" }} >
                        <Card.Img variant="top" src={image} />
                        <Card.Header>
                            <Card.Title>{name}</Card.Title>
                            <Card.Subtitle>${price / 100}</Card.Subtitle>
                        </Card.Header>
                        <Card.Body>
                            <Card.Text>{description}</Card.Text>
                            <Badge variant="primary">{company}</Badge>
                        </Card.Body>
                  
                </Card>
                </Col>
            ))}
           </Row>
        </Container>
    )
}


