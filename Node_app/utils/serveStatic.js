// packages for path and fs are imported from node modules. 
// The sendResponse function is imported from the sendResponse.js 
// file in the utils directory. The serveStatic function is defined as an asynchronous function 
// that takes three parameters: req, res, and basedir. The filePath variable is created 
// by joining the basedir, "public", and "index.html" using the path.join method. 
// The function attempts to read the content of the file at filePath using fs.readFile. 
// If successful, it sends a response with a status code of 200, content type of 'text/html', 
// and the content of the file using the sendResponse function. If an error occurs during file reading, 
// it logs the error to the console.
import path from "node:path"
import fs from "node:fs/promises"
import {sendResponse} from "./sendResponse.js"
// The getContentType function is imported from the getContentType.js file in the utils directory.
import {getContentType} from "./getContentType.js"

export async function serveStatic(req,res,basedir){
    const publicDir = path.join(basedir,"public")
    const filePath = path.join(publicDir, req.url === "/" ? "index.html" : req.url)
    // The ext variable is created by extracting the file extension from filePath using path.extname.
    // The contentType variable is created by calling the getContentType function with ext as an argument.
    const ext = path.extname(filePath)
    const contentType = getContentType(ext)
    try{
        const content = await fs.readFile(filePath)
    
        sendResponse(res,200,contentType,content)
    }catch(err){
        // console.error(err)
        if (err.code === "ENOENT") {
            const content = await fs.readFile(path.join(publicDir, "404.html"))
            sendResponse(res,404,"text/html",content)
        }
        else{
            sendResponse(res,500,"text/html","<html><h1>Server Error: ${err.code}</h1></html>")
        }
    }
    // console.log(filePath)

}

