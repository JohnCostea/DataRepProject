const GAMESPOT_HOSTS = ["gamespot.com", "www.gamespot.com"];

export const buildGamespotSearchLink = (gameTitle) =>
  `https://www.gamespot.com/search/?q=${encodeURIComponent(gameTitle.trim())}`;

export const isGamespotLink = (candidateLink) => {
  try {
    const parsedLink = new URL(candidateLink);
    return parsedLink.protocol === "https:" && GAMESPOT_HOSTS.includes(parsedLink.hostname);
  } catch {
    return false;
  }
};
