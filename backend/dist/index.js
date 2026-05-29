"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//import express from "express"
const ws_1 = require("ws");
//const app = express();
const wss = new ws_1.WebSocketServer({ port: 8080 });
// These above two lines are good enough to atleast a basic webSocket server
let userCount = 0;
let allSockets = [];
// now, setting up the websocket sever with a callback function. that socket passed over there helps in sending and recieving messages
wss.on("connection", (socket) => {
    allSockets.push(socket);
    userCount += 1;
    console.log("user connected #" + userCount);
    // to send the message to the server
    socket.on("message", (message) => {
        console.log("message recieved " + message.toString()); // now the server is getting msg from the browser
        for (let i = 0; i < allSockets.length; i++) {
            const s = allSockets[i];
            //@ts-ignore
            s.send(message.toString() + ": the server responded");
        }
    });
    //Now, How will the server respond back?
});
//# sourceMappingURL=index.js.map