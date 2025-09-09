import React, { useState } from 'react'
import { Button, Card, Container, Form } from 'react-bootstrap'
import { Navigate, useNavigate } from 'react-router-dom'
import { useGlobalState } from '../providers/global';

export const Login = () => {
  const navigate = useNavigate();
  const { dispatch } = useGlobalState();
  const [form, setForm] = useState({
    email: '',
    password: ''
  })

  function onSubmit(e) {
    e.preventDefault();

    if(!form.email || !form.password) {
      alert("Please provide all fields")
      return;
    }

    dispatch({
      type: 'SET_USER',
      payload: form
    })

    navigate('/products')
  }

  return (
    <Container>
      <Card className='w-75'>
        <Card.Body>
          <Card.Title as={'h3'}>Login to Store Ecommerce</Card.Title>
          <Form>
            <Form.Control 
              value={form.email} 
              onChange={(e) => setForm({ ...form, email: e.target.value })} 
              placeholder='Enter your email'
              className='my-4'
              />
            <Form.Control 
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })} 
              placeholder='Enter your password' type='password' 
              className='my-4' 
             />

          </Form>
          <Button variant='dark' className='w-100' onClick={onSubmit}>Login</Button>
        </Card.Body>
      </Card>
    </Container>
  )
}

