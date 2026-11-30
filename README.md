# GameVault

A MERN app for managing a personal video game collection.

Data Representation Project 2026, ATU.

Work in progress.

## Structure

- `src/`, `index.html`, `vite.config.js`: React front end (Vite)
- `BackEnd/`: Express + Mongoose API on port 4000

## Running

```bash
npm install
cp BackEnd/.env.example BackEnd/.env
npm run server
npm run dev
```

Put your Atlas connection string into `BackEnd/.env` before starting the server. Run `npm run server` and `npm run dev` in two separate terminals.
