// socket.js
import { io } from "socket.io-client";

// URL du serveur Socket.io : même origine par défaut (VITE_SOCKET_URL pour un backend séparé)
const ENDPOINT = import.meta.env.VITE_SOCKET_URL || undefined;

export const socket = io(ENDPOINT, {
  autoConnect: false, // On connectera manuellement
  reconnection: true,
  // Le token est relu à chaque (re)connexion
  auth: (cb) => cb({ token: localStorage.getItem("token") }),
});
