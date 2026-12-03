import GameCard from './GameCard.jsx'

function GameGrid(props) {
  return (
    <div className="game-grid">
      {props.gameList.map((game) => (
        <GameCard key={game._id} game={game} reloadGames={props.reloadGames} />
      ))}
    </div>
  )
}

export default GameGrid
