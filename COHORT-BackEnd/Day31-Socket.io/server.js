import "dotenv/config";
import http from 'http'
import {Server} from 'socket.io'
import app from "./src/app.js";
const port = Number(process.env.PORT) || 5000;


const httpServer = http.createServer(app)
const io = new Server(httpServer)

io.on("connection",(socket)=>{
    console.log("New Client Connected");
    console.log(`user :- ${socket.id}`);
    
socket.on('chat message', (msg) => {
    console.log('Message received:', msg);
    io.emit('chat message', msg);
  });
})



httpServer.listen(port, () => {
  console.log("Server running on port", port);
});
