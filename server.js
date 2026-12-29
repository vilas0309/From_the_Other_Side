import http from "node:http"    
import {serveStatic} from "./utils/serveStatic.js"
import {handleGet} from "./handlers/routehandlers.js"
import {handlePost} from "./handlers/routehandlers.js"
import {handleNews} from "./handlers/routehandlers.js"

const PORT = process.env.PORT || 8000
const __dirname = import.meta.dirname
// console.log(await getdata())

const server = http.createServer(async(req,res)=>{
    if(req.url==="/api"){
        if(req.method==="GET"){
        return await handleGet(res)
        }
        else if(req.method==="POST"){
            return await handlePost(req,res)
        }
    } else if (req.url === "/api/news") {

      return await handleNews(req, res)

    } 
    else if(!req.url.startsWith("/api")){
        return await serveStatic(req,res,__dirname)
    }
    
    // res.end("Hello from the server!")
    // res.statusCode = 200
    // res.setHeader('Content-Type', 'text/html')
    // Headers can be set using the setHeader method, which takes two arguments: the name of the header and its value. For example, to set the Content-Type header to text/html, you can use res.setHeader('Content-Type', 'text/html').
    // res.writeHead(200, {'Content-Type': 'text/html'})
    // res.end(`<html><h1>Hello from the server!</h1></html>`)
  
})
server.listen(PORT,()=> console.log(`server running on port:${PORT}`))
