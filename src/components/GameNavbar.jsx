import { Link, NavLink } from 'react-router-dom'
import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'

function GameNavbar() {
  return (
    <Navbar bg="dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold">🎮 GameVault</Navbar.Brand>
        <Nav className="me-auto">
          <Nav.Link as={NavLink} to="/" end>Home</Nav.Link>
          <Nav.Link as={NavLink} to="/library">My Games</Nav.Link>
          <Nav.Link as={NavLink} to="/add">Add Game</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  )
}

export default GameNavbar
