import http from "http";
import { Server } from "socket.io";
import app from "./app.js";
import setupSocket from "./config/socket.js";

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

setupSocket(io);

server.listen(5000, () => {
  console.log("Backend running at http://localhost:5000");
});
