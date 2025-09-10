import type { Buffer } from "buffer"
import net from "net"

const client = net.createConnection({port: 4000}, ()=> {
    client.write("Olá, azulão")
})

client.on("data", (data:Buffer)=> {
    console.log(`Resposta do servidor azul ${data.toString()}`)
})

client.on("end", ()=> {
    console.log("Desconectado do servidor")
})