import { useState, useEffect } from 'react'
import axios from 'axios'
import Form from 'react-bootstrap/Form'
import GameGrid from './GameGrid.jsx'

function GameLibrary() {
  const [games, setGames] = useState([])
  const [searchText, setSearchText] = useState('')

  const loadGames = () => {
    axios.get('http://localhost:4000/api/games')
      .then((response) => setGames(response.data))
      .catch((error) => console.log('Could not load games:', error))
  }

  useEffect(() => {
    loadGames()
  }, [])

  const matchingGames = games.filter((game) =>
    game.title.toLowerCase().includes(searchText.toLowerCase())
  )

  const showGames = () => {
    if (games.length === 0) {
      return <p>No games yet. Add one to get started.</p>
    }
    if (matchingGames.length === 0) {
      return <p>No games match "{searchText}".</p>
    }
    return <GameGrid gameList={matchingGames} reloadGames={loadGames} />
  }

  return (
    <div>
      <h2 className="mb-3">My Games</h2>
      <Form.Control
        type="search"
        placeholder="Search by title..."
        className="mb-4 search-box"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />
      {showGames()}
    </div>
  )
}

export default GameLibrary
