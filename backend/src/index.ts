
import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer ({port: 8080});

interface User{
    socket: WebSocket,
    room: string
}

let allSockets: User[] = [];

wss.on("connection", (socket) => {

    socket.on("message", (message) => {

        // we need to parse the incoming object bcoz even if we send the message as an object,
        // webSocket will read it as a string (bcoz websocket only reads string and binary)
        // that's why we convert the incoming message to an object kyonki hamne as a object hi message ko bheja tha
        const parsedMessage = JSON.parse(message as unknown as string);
        
        if(parsedMessage.type == "join"){
            allSockets.push({
                //@ts-ignore
                socket,
                room: parsedMessage.payload.roomId
            })
        }

        if(parsedMessage.type == "chat"){
            console.log("user wants to chat");

            let currentUserRoom = null;
            for(let i = 0; i < allSockets.length; i++){
                //@ts-ignore
                if(allSockets[i].socket == socket){
                    //@ts-ignore
                    currentUserRoom = allSockets[i].room
                }
            }

            for(let i = 0; i < allSockets.length; i++){
                //@ts-ignore
                if(allSockets[i].room == currentUserRoom){
                    //@ts-ignore
                    allSockets[i].socket.send(parsedMessage.payload.message)
                }
            }
        }
    })
})





















// //import express from "express"
// import {WebSocketServer} from 'ws';

// //const app = express();
// const wss = new WebSocketServer({port: 8080});

// // These above two lines are good enough to atleast a basic webSocket server

// let userCount = 0;
// let allSockets = [];

// // now, setting up the websocket sever with a callback function. that socket passed over there helps in sending and recieving messages
// wss.on("connection", (socket) =>{
//     allSockets.push(socket);
//      userCount += 1;
//      console.log("user connected #" + userCount);
    
//      // to send the message to the server
//      socket.on("message", (message) => {
//             console.log("message recieved " + message.toString());  // now the server is getting msg from the browser
            
//             for(let i = 0; i < allSockets.length; i++){
//                const s = allSockets[i];
//                 //@ts-ignore
//                s.send(message.toString() + ": the server responded");   //Now, How will the server respond back? this line way

            

//             }
           
               
            
//      })

     
     
// })


