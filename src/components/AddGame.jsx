import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import Form from 'react-bootstrap/Form'
import Button from 'react-bootstrap/Button'

function AddGame() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [genre, setGenre] = useState('Action')
  const [releaseYear, setReleaseYear] = useState('')
  const [rating, setRating] = useState('')
  const [poster, setPoster] = useState('')
  const [gamespotLink, setGamespotLink] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()

    const newGame = { title, description, genre, releaseYear, rating, poster, gamespotLink }

    axios.post('http://localhost:4000/api/games', newGame)
      .then(() => navigate('/library'))
      .catch((error) => console.log('Could not add game:', error))
  }

  return (
    <div className="form-panel">
      <h2 className="mb-4">Add a Game</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Title</Form.Label>
          <Form.Control value={title} onChange={(e) => setTitle(e.target.value)} required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control as="textarea" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Genre</Form.Label>
          <Form.Select value={genre} onChange={(e) => setGenre(e.target.value)}>
            <option>Action</option>
            <option>Adventure</option>
            <option>RPG</option>
            <option>Shooter</option>
            <option>Platformer</option>
            <option>Puzzle</option>
            <option>Racing</option>
            <option>Sports</option>
            <option>Horror</option>
            <option>Other</option>
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Release Year</Form.Label>
          <Form.Control type="number" value={releaseYear} onChange={(e) => setReleaseYear(e.target.value)} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Rating (0 to 10)</Form.Label>
          <Form.Control type="number" min="0" max="10" value={rating} onChange={(e) => setRating(e.target.value)} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Poster Image Link</Form.Label>
          <Form.Control value={poster} onChange={(e) => setPoster(e.target.value)} />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>GameSpot Link</Form.Label>
          <Form.Control value={gamespotLink} onChange={(e) => setGamespotLink(e.target.value)} />
          <Form.Text>Leave this empty and a GameSpot search link is made from the title.</Form.Text>
        </Form.Group>

        <Button type="submit" variant="primary">Add Game</Button>
      </Form>
    </div>
  )
}

export default AddGame
