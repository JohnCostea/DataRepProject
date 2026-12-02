# GameVault

**Ionut Costea – Data Representation Project 2026 – ATU Computing and Digital Media**

GameVault is a web app I'm building to keep track of my video game collection. For each game you can save a description, a poster image and a link to the game's page on GameSpot, so everything about a game is in one place. I picked games because I'm into game development (my final year project is a game), and a game library is a good fit for showing how data is stored, queried and shown on screen.

The app is built on the MERN stack: MongoDB, Express, React and Node.js.

## Current progress

This is still a work in progress. So far I have:

- [x] Set up the React front end with Vite
- [x] Set up an Express server running on port 4000
- [x] Connected the server to a MongoDB Atlas database using Mongoose
- [x] Created the game model, with validation on every field
- [x] Added routes to list all games and add a new game
- [x] Set up basic page routing (shelf page and a 404 page)
- [ ] Get, update and delete routes for a single game
- [ ] Add and edit forms
- [ ] Search, filter and sort
- [ ] Statistics page using MongoDB aggregation
- [ ] Styling and layout
- [ ] User guide in the wiki

## What a game looks like in the database

| Field | Type | Notes |
|---|---|---|
| title | String | required |
| description | String | required |
| posterUrl | String | link to a poster image |
| gamespotUrl | String | has to be a gamespot.com link; if it's left blank, the server makes a GameSpot search link from the title |
| genre | String | one of a fixed list (RPG, Shooter, Puzzle, ...) |
| platforms | Array of Strings | e.g. PC, PlayStation, Nintendo Switch |
| releaseYear | Number | 1970–2035 |
| rating | Number | 0–10 |
| playStatus | String | Backlog, Playing, Completed or Dropped |
| isFavourite | Boolean | |

## Project structure

I kept the same layout we used in the labs: the React app is at the root of the repo and the server is in the `BackEnd` folder. Inside `BackEnd` I split the code into folders so each file does one job, rather than having everything in one server file.

```
├── src/                 React front end
│   ├── api/             axios requests to the server
│   ├── components/      TopBar, GameTile
│   └── pages/           ShelfPage, MissingPage
├── BackEnd/
│   ├── server.js        starts Express on port 4000
│   ├── config/          loads .env and connects to MongoDB Atlas
│   ├── models/          Mongoose schema for a game
│   ├── controllers/     what each route actually does
│   ├── routes/          which URL goes to which controller
│   └── utils/           GameSpot link helpers
├── index.html
└── vite.config.js
```

## Running it

You need Node.js and a MongoDB Atlas database.

1. Install everything:
   ```
   npm install
   ```
2. Copy `BackEnd/.env.example` to `BackEnd/.env` and put your Atlas connection string in it.
3. Start the server:
   ```
   npm run server
   ```
4. In a second terminal, start the React app:
   ```
   npm run dev
   ```
5. Open http://localhost:5173

## API so far

| Method | Route | What it does |
|---|---|---|
| GET | `/api/health` | checks the server is up |
| GET | `/api/vault/games` | gets all games, newest first |
| POST | `/api/vault/games` | adds a new game |
