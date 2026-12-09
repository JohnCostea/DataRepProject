# GameVault

**Ionut Costea – Data Representation Project 2026 – ATU Computing and Digital Media**

GameVault is a web app I built to keep track of my video game collection. For each game you can save a description, a poster image, a rating and a link to the game's page on GameSpot, so everything about a game is in one place. I picked games because I'm into game development (my final year project is a game), and a game library is a good fit for showing how data is stored, queried and shown on screen.

The app is built on the MERN stack: MongoDB, Express, React and Node.js.

![GameVault home page](docs/images/01-home.png)

## Features

- **View your collection.** All your games are shown as cards with their poster, genre, year, rating and description.
- **Add a game** using a form.
- **Edit a game.** The form opens already filled in with the game's current details.
- **Delete a game.** It asks you to confirm first, so you can't delete something by accident.
- **Search by title.** The list filters as you type, and capital letters don't matter.
- **GameSpot links.** Every game has a "View on GameSpot" button that opens in a new tab.

![My Games page](docs/images/02-my-games.png)

## What I added beyond the labs

The labs showed us how to do create, read, update and delete with a list of movies. On top of that I added:

1. **Automatic GameSpot links.** If you don't paste a GameSpot link when adding a game, the server builds a GameSpot search link from the title using `encodeURIComponent`. If you rename the game later, the automatic link updates to the new name, but a link you pasted yourself is left alone.
2. **Live search.** The My Games page has a search box that filters the games with `.filter()` and `.includes()` as you type, and shows a message when nothing matches.
3. **Rating colours.** The rating badge is green for 8–10, yellow for 5–7 and red below 5, using a small `ratingColour()` function.
4. **Poster placeholder.** If a game has no poster, the card shows a coloured box with the first letter of the title, so every card has the same layout.
5. **Validation on the server.** The schema makes title and description required and keeps the rating between 0 and 10. `runValidators` makes sure those rules also apply when a game is edited.
6. **Styling.** React Bootstrap's dark theme, cards that lift when you hover over them, the current page highlighted in the navbar (`NavLink`), a home page with a short feature overview, and a footer.

## What a game looks like in the database

| Field | Type | Notes |
|---|---|---|
| title | String | required |
| description | String | required |
| genre | String | picked from a dropdown (Action, RPG, Puzzle, ...) |
| releaseYear | Number | |
| rating | Number | 0 to 10 |
| poster | String | link to a poster image |
| gamespotLink | String | link to the game on GameSpot; if it's left empty the server makes a search link from the title |

## Project structure

I kept the same layout we used in the labs: the React app is at the root of the repo and the server is in the `BackEnd` folder.

```
├── BackEnd/
│   └── server.cjs           Express server, Mongoose schema and all the API routes
├── src/
│   ├── main.jsx             starts React and loads Bootstrap
│   ├── App.jsx              navbar, page routes and footer
│   ├── index.css            extra styles on top of Bootstrap
│   └── components/
│       ├── GameNavbar.jsx   navigation bar
│       ├── Home.jsx         welcome page
│       ├── GameLibrary.jsx  loads the games from the server and has the search box
│       ├── GameGrid.jsx     lays out the list of games
│       ├── GameCard.jsx     shows one game, with the Edit and Delete buttons
│       ├── AddGame.jsx      form to add a game
│       ├── EditGame.jsx     form to change a game
│       ├── PageFooter.jsx   footer shown on every page
│       └── PageNotFound.jsx shown for a URL that doesn't exist
├── docs/                    user guide and screenshots
├── index.html
└── vite.config.js
```

## API

The server runs on port 4000.

| Method | Route | What it does |
|---|---|---|
| GET | `/api/games` | gets all the games |
| GET | `/api/games/:id` | gets one game by its id |
| POST | `/api/games` | adds a new game |
| PUT | `/api/games/:id` | updates a game by its id |
| DELETE | `/api/games/:id` | deletes a game by its id |

## User guide

There is a step-by-step guide with screenshots, written for people who aren't technical, in the [project wiki](../../wiki). A copy is also in [docs/User-Guide.md](docs/User-Guide.md).

## Running it

You need Node.js installed.

1. Install everything:
   ```
   npm install
   ```
2. Start the server:
   ```
   npm run server
   ```
3. In a second terminal, start the React app:
   ```
   npm run dev
   ```
4. Open http://localhost:5173

## Technologies

- **React** with **Vite**, for the front end
- **React Router**, for moving between pages
- **React Bootstrap**, for the layout and styling
- **axios**, for all requests from React to the server
- **Node.js** and **Express**, for the server
- **Mongoose**, for talking to the database
- **MongoDB Atlas**, the cloud database
