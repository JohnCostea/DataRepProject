import axios from 'axios'
import { Link } from 'react-router-dom'
import Card from 'react-bootstrap/Card'
import Button from 'react-bootstrap/Button'
import Badge from 'react-bootstrap/Badge'

function GameCard(props) {
  const game = props.game

  const handleDelete = () => {
    if (!window.confirm(`Delete ${game.title} from your vault?`)) {
      return
    }

    axios.delete('http://localhost:4000/api/games/' + game._id)
      .then(() => props.reloadGames())
      .catch((error) => console.log('Could not delete game:', error))
  }

  return (
    <Card className="h-100">
      {game.poster && <Card.Img variant="top" src={game.poster} className="game-poster" />}
      <Card.Body>
        <Card.Title>{game.title}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">
          {game.genre} {game.releaseYear && `(${game.releaseYear})`}
        </Card.Subtitle>
        {typeof game.rating === 'number' && <Badge bg="success" className="mb-2">{game.rating} / 10</Badge>}
        <Card.Text>{game.description}</Card.Text>
        <div className="d-flex flex-wrap gap-2">
          <Button href={game.gamespotLink} target="_blank" variant="danger" size="sm" className="text-nowrap">
            View on GameSpot
          </Button>
          <Button as={Link} to={'/edit/' + game._id} variant="outline-light" size="sm">
            Edit
          </Button>
          <Button variant="outline-secondary" size="sm" onClick={handleDelete}>
            Delete
          </Button>
        </div>
      </Card.Body>
    </Card>
  )
}

export default GameCard
