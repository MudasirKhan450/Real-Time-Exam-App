// const io =  IoManager.getInstance()
// const io = new IoManager.getInstance()
// import { IoManager } from "./IOManager"
import http from "http"
import {Server} from "socket.io"


const server = http.createServer()
const io = new Server(server)
// io.listen(3000)


io.on("connection",(client)=>{
    client.on("event",data=>{
        const Type = data.type
    })
    client.on("disconnect",()=>{})
})

