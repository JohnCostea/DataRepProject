# GameVault User Guide

Welcome to **GameVault**! GameVault is a simple website for keeping a list of your video games. For every game you can save:

- its **name**
- a short **description**
- its **genre** (Action, RPG, Puzzle, and so on)
- the **year** it came out
- your **rating** out of 10
- a **picture** (poster) of the game
- a **link to GameSpot**, a popular gaming website where you can read more about the game

You don't need any technical knowledge to use GameVault. This guide walks you through everything step by step.

---

## Contents

1. [Opening GameVault](#1-opening-gamevault)
2. [Finding your way around](#2-finding-your-way-around)
3. [Seeing your games](#3-seeing-your-games)
4. [Adding a game](#4-adding-a-game)
5. [Reading more about a game on GameSpot](#5-reading-more-about-a-game-on-gamespot)
6. [Searching for a game](#6-searching-for-a-game)
7. [Editing a game](#7-editing-a-game)
8. [Deleting a game](#8-deleting-a-game)
9. [Something not working?](#9-something-not-working)

---

## 1. Opening GameVault

GameVault runs on your own computer. The first time you use it, someone needs to set it up (see **Setting it up** below). After that, starting it only takes two steps.

### Starting GameVault

1. Open the GameVault folder in **Visual Studio Code**.
2. Open a terminal (in the top menu, click **Terminal → New Terminal**), type the following and press **Enter**:
   ```
   npm run server
   ```
   Wait until you see the message **"Connected to MongoDB Atlas"**. Leave this window open.
3. Open a **second** terminal (click the **+** button in the terminal area), type the following and press **Enter**:
   ```
   npm run dev
   ```
4. Open your web browser (Chrome, Edge, Firefox...) and go to:
   **http://localhost:5173**

You should now see the GameVault welcome page. 🎮

![The GameVault welcome page](https://raw.githubusercontent.com/JohnCostea/DataRepProject/main/docs/images/01-home.png)

> **Tip:** Keep both terminal windows open the whole time you're using GameVault. If you close them, the website stops working.

### Setting it up (first time only)

1. Install **Node.js** from https://nodejs.org (pick the "LTS" version and click through the installer).
2. Download the GameVault project from GitHub: click the green **Code** button on the main project page, then **Download ZIP**, and unzip it.
3. Open the folder in Visual Studio Code, open a terminal, type the following and press **Enter**:
   ```
   npm install
   ```
   This downloads everything GameVault needs. It can take a minute or two.

---

## 2. Finding your way around

At the top of every page there is a dark bar with these links:

| Link | What it does |
|---|---|
| **GameVault** | Takes you back to the welcome page |
| **Home** | Also takes you back to the welcome page |
| **My Games** | Shows all the games you have saved |
| **Add Game** | Opens the form to add a new game |

The link for the page you're on is shown in white, so you always know where you are.

The welcome page also has two big buttons, **View my games** and **Add a game**, which do the same as the links above. Below them, three boxes sum up what GameVault can do.

---

## 3. Seeing your games

Click **My Games** at the top of the page.

Each game appears as a **card**. A card shows:

- the game's **poster** at the top. If you didn't add a poster, you'll see a coloured box with the first letter of the game's name instead
- the **name** of the game
- the **genre** and the **year** in brackets, e.g. *Platformer (2017)*
- your **rating** in a small coloured box, e.g. **9 / 10**. The colour tells you at a glance how good the game is:
  - 🟩 **green**: 8 to 10, a great game
  - 🟨 **yellow**: 5 to 7, a good game
  - 🟥 **red**: below 5, not one of your favourites
- the **description**
- three buttons: **View on GameSpot**, **Edit** and **Delete**

![A single game card](https://raw.githubusercontent.com/JohnCostea/DataRepProject/main/docs/images/07-game-card.png)

Here's what the **My Games** page looks like with a few games in it:

![The My Games page](https://raw.githubusercontent.com/JohnCostea/DataRepProject/main/docs/images/02-my-games.png)

*(Some of the other screenshots in this guide use simple example posters. Your cards will show whatever picture you add.)*

If you haven't added any games yet, you'll see the message *"No games yet. Add one to get started."*

---

## 4. Adding a game

1. Click **Add Game** at the top of the page.
2. Fill in the form:

| Box | What to type | Do I have to fill it in? |
|---|---|---|
| **Title** | The name of the game, e.g. *Hollow Knight* | ✅ Yes |
| **Description** | A sentence or two about the game | ✅ Yes |
| **Genre** | Click the box and pick one from the list | Already set to *Action*, so change it if needed |
| **Release Year** | The year the game came out, e.g. *2017* | Optional |
| **Rating (0 to 10)** | How much you like it, from 0 (worst) to 10 (best) | Optional |
| **Poster Image Link** | A web link to a picture of the game (see below) | Optional |
| **GameSpot Link** | A web link to the game's page on GameSpot (see below) | Optional |

Here's what the form looks like, filled in:

![The Add a Game form, filled in](https://raw.githubusercontent.com/JohnCostea/DataRepProject/main/docs/images/03-add-game.png)

3. Click the blue **Add Game** button.

You're taken straight to **My Games**, and your new game appears in the list. 🎉

### How do I get a poster image link?

1. Search for the game's name and "poster" in Google Images.
2. **Right-click** on a picture you like.
3. Choose **"Copy image address"** (in some browsers it's called "Copy image link").
4. Click in the **Poster Image Link** box and paste it (**Ctrl + V** on Windows, **Cmd + V** on Mac).

If the picture doesn't show up on the card afterwards, the website it came from might not allow it to be shown elsewhere. Just try a different picture.

### How do I get a GameSpot link?

1. Go to https://www.gamespot.com and search for the game.
2. Click on the game to open its page.
3. Copy the address from the bar at the top of your browser.
4. Paste it into the **GameSpot Link** box.

**Don't want to bother?** Leave the GameSpot Link box **empty**. GameVault automatically creates a link that searches GameSpot for your game's name, so the **View on GameSpot** button always works.

---

## 5. Reading more about a game on GameSpot

On any game card, click the red **View on GameSpot** button. GameSpot opens in a **new tab**, so GameVault stays open in your original tab.

---

## 6. Searching for a game

When you have lots of games, the search box makes it quick to find one.

1. Go to **My Games**.
2. Click in the box that says **Search by title...** above your games.
3. Start typing part of the game's name, e.g. *hollow*.

The list updates as you type, showing only the games whose name contains what you typed. For example, typing *port* shows only **Portal 2**:

![Searching for "port"](https://raw.githubusercontent.com/JohnCostea/DataRepProject/main/docs/images/04-search.png)

It doesn't matter whether you use capital letters or not.

- If nothing matches, you'll see a message like *No games match "zelda".*
- To see all your games again, delete what you typed, or click the small **×** at the end of the search box.

---

## 7. Editing a game

1. Go to **My Games**.
2. Find the game you want to change and click its **Edit** button.
3. The form opens with the game's current details already filled in.

![The Edit Game form with the current details filled in](https://raw.githubusercontent.com/JohnCostea/DataRepProject/main/docs/images/05-edit-game.png)

4. Change whatever you like, for example fix a typo or update your rating.
5. Click the blue **Save Changes** button.

You're taken back to **My Games**, where you'll see the updated game.

> **Tip:** If you change a game's name and you never added your own GameSpot link, the **View on GameSpot** button automatically updates to search for the new name.

---

## 8. Deleting a game

1. Go to **My Games**.
2. Find the card of the game you want to remove.
3. Click the grey **Delete** button at the bottom of that card.

![The Delete button on a game card](https://raw.githubusercontent.com/JohnCostea/DataRepProject/main/docs/images/06-delete-button.png)

4. A small box pops up asking *"Delete [game name] from your vault?"*
   - Click **OK** to delete it. The game disappears from the list.
   - Click **Cancel** if you changed your mind. Nothing happens.

> ⚠️ **Be careful:** deleting a game is permanent. There is no "undo", so you'd have to add it again.

---

## 9. Something not working?

| What you see | What to do |
|---|---|
| The page at http://localhost:5173 won't open | Make sure the terminal where you typed `npm run dev` is still open. If you closed it, open a new terminal and type `npm run dev` again. |
| The **My Games** page always says "No games yet", even after adding one | The server isn't running. Check the terminal where you typed `npm run server` is still open and says "Connected to MongoDB Atlas". |
| Clicking **Add Game** does nothing | Make sure you filled in **Title** and **Description**, because they're required. Also check that the server is running (see above). |
| A game's picture isn't showing | The image link doesn't work. Delete the game and add it again with a different picture link. |
| The server terminal says "Could not connect to MongoDB" | Check you're connected to the internet, because GameVault saves your games online. Then close that terminal, open a new one and type `npm run server` again. |

---

*GameVault, Data Representation Project 2026, ATU.*
