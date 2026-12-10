import { useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import Card from 'react-bootstrap/Card'
import Button from 'react-bootstrap/Button'
import Badge from 'react-bootstrap/Badge'

function ratingColour(rating) {
  if (rating >= 8) return 'success'
  if (rating >= 5) return 'warning'
  return 'danger'
}

function GameCard(props) {
  const game = props.game
  const [posterFailed, setPosterFailed] = useState(false)

  const handleDelete = () => {
    if (!window.confirm(`Delete ${game.title} from your vault?`)) {
      return
    }

    axios.delete('http://localhost:4000/api/games/' + game._id)
      .then(() => props.reloadGames())
      .catch((error) => console.log('Could not delete game:', error))
  }

  return (
    <Card className="h-100 game-card">
      {game.poster && !posterFailed ? (
        <Card.Img
          variant="top"
          src={game.poster}
          alt={game.title}
          className="game-poster"
          onError={() => setPosterFailed(true)}
        />
      ) : (
        <div className="game-poster poster-placeholder">{game.title.charAt(0)}</div>
      )}
      <Card.Body className="d-flex flex-column">
        <Card.Title>{game.title}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">
          {game.genre} {game.releaseYear && `(${game.releaseYear})`}
        </Card.Subtitle>
        {typeof game.rating === 'number' && (
          <div>
            <Badge bg={ratingColour(game.rating)} className="mb-2">{game.rating} / 10</Badge>
          </div>
        )}
        <Card.Text className="game-description">{game.description}</Card.Text>
        <div className="d-flex flex-wrap gap-2 mt-auto">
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
