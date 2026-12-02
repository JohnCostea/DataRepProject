import { Link } from 'react-router-dom'
import Button from 'react-bootstrap/Button'

function Home() {
  return (
    <div className="text-center py-5">
      <h1>Welcome to GameVault</h1>
      <p className="lead">Keep track of your video game collection in one place.</p>
      <Button as={Link} to="/library" variant="primary" className="me-2">View my games</Button>
      <Button as={Link} to="/add" variant="outline-light">Add a game</Button>
    </div>
  )
}

export default Home
