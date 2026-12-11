const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const port = 4000;

app.use(cors());
app.use(express.json());

const databaseLink = 'mongodb+srv://admin:admin@cluster0.pagjggn.mongodb.net/GameVaultDB';

mongoose.connect(databaseLink)
    .then(() => console.log('Connected to MongoDB Atlas'))
    .catch((error) => console.log('Could not connect to MongoDB:', error.message));

const gameSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    genre: String,
    releaseYear: Number,
    rating: { type: Number, min: 0, max: 10 },
    poster: String,
    gamespotLink: String
});

const GameModel = mongoose.model('vaultGames', gameSchema);

function makeGamespotLink(title) {
    return 'https://www.gamespot.com/search/?q=' + encodeURIComponent(title);
}

app.get('/api/games', async (req, res) => {
    const games = await GameModel.find({});
    res.json(games);
});

app.get('/api/games/:id', async (req, res) => {
    const game = await GameModel.findById(req.params.id);
    res.json(game);
});

app.post('/api/games', async (req, res) => {
    const { title, description, genre, releaseYear, rating, poster, gamespotLink } = req.body;

    const newGame = new GameModel({
        title,
        description,
        genre,
        releaseYear,
        rating,
        poster,
        gamespotLink: gamespotLink || makeGamespotLink(title)
    });

    try {
        await newGame.save();
        res.status(201).json({ message: 'Game added to the vault', game: newGame });
    } catch (error) {
        res.status(400).json({ message: 'Game could not be saved', error: error.message });
    }
});

app.put('/api/games/:id', async (req, res) => {
    const { title, description, genre, releaseYear, rating, poster, gamespotLink } = req.body;

    const isAutomaticLink = !gamespotLink || gamespotLink.startsWith('https://www.gamespot.com/search/');

    const updatedDetails = {
        title,
        description,
        genre,
        releaseYear,
        rating,
        poster,
        gamespotLink: isAutomaticLink ? makeGamespotLink(title) : gamespotLink
    };

    try {
        const updatedGame = await GameModel.findByIdAndUpdate(req.params.id, updatedDetails, { returnDocument: 'after', runValidators: true });
        res.json({ message: 'Game updated', game: updatedGame });
    } catch (error) {
        res.status(400).json({ message: 'Game could not be updated', error: error.message });
    }
});

app.delete('/api/games/:id', async (req, res) => {
    const deletedGame = await GameModel.findByIdAndDelete(req.params.id);
    res.json({ message: 'Game removed from the vault', game: deletedGame });
});

app.listen(port, () => {
    console.log(`GameVault server listening on port ${port}`);
});
