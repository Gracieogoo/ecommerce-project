import { Link, useNavigate } from 'react-router-dom'
import { Button, Container } from 'react-bootstrap'

export const Landing = () => {
    const navigate = useNavigate()

  return (
      <>
   <Container className='mt-auto'>
     <h2 className='text-center'>Welcome to my Ecommerce store</h2>
      <p className='text-center'>Your go-to store for interior accesories.</p>
    <Button onClick={() => navigate("/login")} variant='dark' className="w-100">Login</Button>
   </Container>
  </>
  )
}
