import { Card, Button, Row, Col, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { fakeProducts } from './data';

const HomePage = () => {
    return (
        <Container>
            <h2>Products</h2>
            <Row>
                {fakeProducts.map((product) => (
                    <Col sm={12} md={6} lg={4} key={product.id}>
                        <Card className="my-3">
                            <Card.Img variant="top" src={product.image} />
                            <Card.Body>
                                <Card.Title>{product.name}</Card.Title>
                                <Card.Text>${product.price / 100}</Card.Text>
                                <Link to={`/product/${product.id}`}>
                                    <Button variant="primary">View Details</Button>
                                </Link>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
}

export default HomePage;