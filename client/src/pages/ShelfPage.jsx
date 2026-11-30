import { useEffect, useState } from "react";
import GameTile from "../components/GameTile";
import { fetchVaultGames } from "../api/vaultApi";

const ShelfPage = () => {
  const [shelfGames, setShelfGames] = useState([]);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    fetchVaultGames()
      .then((shelfResult) => setShelfGames(shelfResult.games))
      .catch(() => setLoadFailed(true));
  }, []);

  if (loadFailed) {
    return <p>Could not load games. Is the server running on port 4000?</p>;
  }

  return (
    <>
      <h1>Your Shelf</h1>
      {shelfGames.length === 0 ? (
        <p>No games yet.</p>
      ) : (
        <div className="game-grid">
          {shelfGames.map((shelfGame) => (
            <GameTile key={shelfGame._id} vaultGame={shelfGame} />
          ))}
        </div>
      )}
    </>
  );
};

export default ShelfPage;
