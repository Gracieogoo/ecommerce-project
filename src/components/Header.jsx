
import React from 'react';
import { Container, Nav, Navbar } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { MdAddShoppingCart } from "react-icons/md";

const Header = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Link to="/">
          <Navbar.Brand>MyShop</Navbar.Brand>
        </Link>
        <Nav className="ms-auto">
          <Link to="/cart" className='text-light'>
          Cart
          <MdAddShoppingCart color='#fff' size={20} />
          </Link>
        </Nav>
      </Container>
    </Navbar>
  );
};

export default Header;
