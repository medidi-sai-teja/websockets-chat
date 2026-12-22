// create websockets server
const ws = require("ws")

const wss = new ws.Server({port: 3000, maxPayload: 1024});
console.log("Websocket Server is runnning on port 3000")


// Broadcast Function for USER_JOIN, CHAT_MESSAGE, USER_LEFT
function broadcast(message){
    const message = JSON.Stringify(data);
    wss.clients.forEach(client=>{
        if(client.readyState === WebSocket.OPEN){
            client.send(message)
        }
    })
}

// start listening for client connections
wss.on("connection", (socket)=>{
    console.log("A new client connected")
    console.log("Connected clients: ", wss.clients.size)

    // receive client messages
    socket.on("message", (data)=>{
        const message = data.toString()
        console.log(message)
        // socket.send
        // broadcast messages to other clients
        wss.clients.forEach(client=>{

            if(socket.readyState === ws.OPEN && socket !== client)
                client.send(message)
        })
    })

    // handle connection close
    socket.on('close', ()=>{
        console.log("Connection closed");
        console.log("Connected clients: ", wss.clients.size)

    })

    // handle connection error
    socket.on('error', (error)=>{
        console.error("Connection Error: ", error.message);
    })

    
    
})