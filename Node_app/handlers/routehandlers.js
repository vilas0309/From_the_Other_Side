import {getdata} from "../utils/getData.js"
import {sendResponse} from "../utils/sendResponse.js"
import {parseJSONbody} from "../utils/parseJSONbody.js"
import {addNewSightings} from "../utils/addNewSightings.js"
import { sanitizeInput } from "../utils/sanitizeInput.js"
import { sightingsEvents } from "../events/sightingsEvents.js"
import { stories } from "../data/stories.js";

export async function handleGet(res){
    const data = await getdata()
    const payload = JSON.stringify(data)
    sendResponse(res,200,"application/json",payload)
}

export async function handlePost(req,res){
    // console.log("POST request received")
    // const test= await parseJSONbody(req)
    // console.log(test)

    try{
        const data = await parseJSONbody(req)

        const sanitizedData = sanitizeInput(data)
        
        await addNewSightings(sanitizedData )

        sightingsEvents.emit('sighting-added',sanitizedData)

        sendResponse(res,201,"application/json",JSON.stringify(sanitizedData))
    } 
    catch (error) {
        sendResponse(res,400,"application/json",JSON.stringify({message:"Invalid request body"}))
    }
}

export async function handleNews(req,res) {
    res.statusCode= 200

    res.setHeader("Content-type","text/event-stream")
    res.setHeader("Cache-Control","no-cache")
    res.setHeader("Connection","keep-alive")

    setInterval(()=>{
        let randomIndex = Math.floor(Math.random()*stories.length)

        res.write(
            `data: ${JSON.stringify({
                event: 'news-update',
                story: stories[randomIndex]
            })}\n\n`
        )
        // console.log(stories[randomIndex])
    },3000)
    
}