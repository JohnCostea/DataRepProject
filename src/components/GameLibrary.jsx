import { useState, useEffect } from 'react'
import axios from 'axios'
import GameGrid from './GameGrid.jsx'

function GameLibrary() {
  const [games, setGames] = useState([])

  const loadGames = () => {
    axios.get('http://localhost:4000/api/games')
      .then((response) => setGames(response.data))
      .catch((error) => console.log('Could not load games:', error))
  }

  useEffect(() => {
    loadGames()
  }, [])

  return (
    <div>
      <h2 className="mb-4">My Games</h2>
      {games.length === 0 ? <p>No games yet. Add one to get started.</p> : <GameGrid gameList={games} reloadGames={loadGames} />}
    </div>
  )
}

export default GameLibrary
