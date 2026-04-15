require("dotenv").config();
const app = require("./src/app");

const { Server } = require("socket.io");

const http = require("http");

const PORT = process.env.PORT;
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

app.set("io", io);

io.on("connection", (socket) => {
  console.log("Cliente conectado:", socket.id);
});


server.listen(PORT, () => {
    console.log(`Servidor con sockets corriendo en puerto ${PORT}`);
});




