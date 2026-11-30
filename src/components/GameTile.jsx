const GameTile = ({ vaultGame }) => (
  <article className="game-tile">
    {vaultGame.posterUrl && <img src={vaultGame.posterUrl} alt={`${vaultGame.title} poster`} />}
    <h3>{vaultGame.title}</h3>
    <p>{vaultGame.description}</p>
    <a href={vaultGame.gamespotUrl} target="_blank" rel="noopener noreferrer">
      View on GameSpot
    </a>
  </article>
);

export default GameTile;
