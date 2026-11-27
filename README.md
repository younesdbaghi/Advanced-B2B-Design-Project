# DevPortal B2B — Advanced-B2B-Design-Project

Portail B2B de gestion de projets de design : rôles **admin / designer / client**, éditeur de maquettes (Fabric.js),
versions, validations & feedbacks, rapports quotidiens, notifications et messagerie temps réel (Socket.io).

**Équipe :** Amine EL GUATE & Douae AHIM

## Stack
- Frontend : React 19 + Vite, React Router, Fabric.js, Recharts / Chart.js
- Backend : Node.js, Express 5, MongoDB (Mongoose), JWT, Socket.io, Nodemailer

## Développement local
```bash
cp .env.example backend/.env      # renseigner MONGO_URI (+ NODE_ENV=development)
npm run install:all
npm run dev:backend               # API sur http://localhost:5000
npm run dev:frontend              # Vite sur http://localhost:5173 (proxy vers l'API)
```
Compte admin créé au premier lancement : `ADMIN_EMAIL` / `ADMIN_PASSWORD` (dev par défaut : `admin` / `admin`).

## Production (un seul service)
Le backend sert l'API (`/Api_B2B`), Socket.io et le frontend compilé (`frontend/dist`).
```bash
npm run install:all && npm run build
NODE_ENV=production npm start
```
Variables : voir `.env.example` (`MONGO_URI` et `JWT_SECRET` obligatoires). Santé : `GET /Api_B2B/health`.

### Docker
```bash
docker build -t devportal .
docker run -p 5000:5000 --env-file backend/.env devportal
```

### Render / Railway / Fly
- **Render** : `render.yaml` fourni (renseigner `MONGO_URI`, `ADMIN_PASSWORD`).
- **Railway / autre** : build `npm run install:all && npm run build`, start `npm start`.
- MongoDB : un cluster gratuit MongoDB Atlas (autoriser l'IP de l'hébergeur, ou `0.0.0.0/0`).

Si front et back sont hébergés séparément : définir `VITE_API_URL` et `VITE_SOCKET_URL` au build du frontend,
et `CLIENT_URL` côté backend.
