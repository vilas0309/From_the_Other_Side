import path from "node:path"
import fs from "node:fs/promises"

export async function getdata(){
    try{
        const pathJSON = path.join("data","data.json")
        const data = await fs.readFile(pathJSON,"utf-8")
        return JSON.parse(data)
    }
    catch(err){
        console.error(err)
        return []
    }

    // return "This from getData.js"
}

// import sightings from "../data/data.json" with { type: "json" }

// export async function getdata(){
//     return sightings
// }