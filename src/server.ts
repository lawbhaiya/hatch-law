// entry point for server and socket.io setup

import http from "http";
import { createApp } from "./app";
// import { initSocket } from "./config/socket";

export async function startServer() {
  const app = createApp();
  const server = http.createServer(app);

  // Socket.io
//   initSocket(server);

  return server;
}
