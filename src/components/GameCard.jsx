import Card from 'react-bootstrap/Card'
import Button from 'react-bootstrap/Button'
import Badge from 'react-bootstrap/Badge'

function GameCard(props) {
  const game = props.game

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
        <Button href={game.gamespotLink} target="_blank" variant="danger" size="sm">
          View on GameSpot
        </Button>
      </Card.Body>
    </Card>
  )
}

export default GameCard
