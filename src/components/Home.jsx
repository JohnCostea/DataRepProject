import { Link } from 'react-router-dom'
import Button from 'react-bootstrap/Button'
import Card from 'react-bootstrap/Card'

const features = [
  { title: 'Build your collection', text: 'Save every game you own with its poster, genre, year and your own rating.' },
  { title: 'Find games fast', text: 'Search your collection by title and the list updates as you type.' },
  { title: 'Read more on GameSpot', text: 'Every game links to GameSpot, even if you don\'t add a link yourself.' }
]

function Home() {
  return (
    <div>
      <div className="text-center py-5 home-hero">
        <h1 className="display-4 fw-bold">Welcome to <span className="brand-accent">GameVault</span></h1>
        <p className="lead">Keep track of your video game collection in one place.</p>
        <Button as={Link} to="/library" variant="primary" size="lg" className="me-2">View my games</Button>
        <Button as={Link} to="/add" variant="outline-light" size="lg">Add a game</Button>
      </div>

      <div className="row g-4 mt-2">
        {features.map((feature) => (
          <div className="col-md-4" key={feature.title}>
            <Card className="h-100 text-center">
              <Card.Body>
                <Card.Title>{feature.title}</Card.Title>
                <Card.Text className="text-muted">{feature.text}</Card.Text>
              </Card.Body>
            </Card>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home
