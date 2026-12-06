# GameVault

**Ionut Costea – Data Representation Project 2026 – ATU Computing and Digital Media**

GameVault is a web app I'm building to keep track of my video game collection. For each game you can save a description, a poster image and a link to the game's page on GameSpot, so everything about a game is in one place. I picked games because I'm into game development (my final year project is a game), and a game library is a good fit for showing how data is stored, queried and shown on screen.

The app is built on the MERN stack: MongoDB, Express, React and Node.js.

## Current progress

This is still a work in progress. So far I have:

- [x] Set up the React front end with Vite and React Bootstrap
- [x] Set up an Express server running on port 4000
- [x] Connected the server to a MongoDB Atlas database using Mongoose
- [x] Created the game schema
- [x] Added routes to get all games, get one game and add a game
- [x] Made pages for Home, My Games and Add Game, with routing between them
- [x] The server makes a GameSpot search link from the title if no link is given
- [x] Delete a game (asks you to confirm first)
- [x] Edit a game
- [x] Search for a game by title
- [ ] Final styling
- [x] User guide in the wiki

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
│   ├── App.jsx              navbar and page routes
│   ├── index.css            a few extra styles
│   └── components/
│       ├── GameNavbar.jsx   navigation bar
│       ├── Home.jsx         welcome page
│       ├── GameLibrary.jsx  loads the games from the server and has the search box
│       ├── GameGrid.jsx     lays out the list of games
│       ├── GameCard.jsx     shows one game
│       ├── AddGame.jsx      form to add a game
│       ├── EditGame.jsx     form to change a game
│       └── PageNotFound.jsx shown for a URL that doesn't exist
├── index.html
└── vite.config.js
```

## User guide

There is a step-by-step guide for using GameVault, written for people who aren't technical, in the [project wiki](../../wiki). A copy is also in [docs/User-Guide.md](docs/User-Guide.md).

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

## API so far

| Method | Route | What it does |
|---|---|---|
| GET | `/api/games` | gets all the games |
| GET | `/api/games/:id` | gets one game by its id |
| POST | `/api/games` | adds a new game |
| PUT | `/api/games/:id` | updates a game by its id |
| DELETE | `/api/games/:id` | deletes a game by its id |
