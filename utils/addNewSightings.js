import { getdata } from "./getData.js";
import fs from "fs/promises";
import path from "path";
import sanitizeHtml from "sanitize-html";

export async function addNewSightings(sightingData) {
    // Implementation for adding new sightings
    try{
        const data = await getdata(); // Assuming getdata fetches existing sightings

        data.push(sightingData);
        const pathJSON = path.join("data","data.json");
        await fs.writeFile(
            pathJSON,
            JSON.stringify(data,null,2),
            'utf-8'
        )
    
    }
        catch (error) {
        throw new Error("Failed to add new sighting");
    }
}

// import { getdata } from "./getData.js"

// export async function addNewSightings(sightingData) {
//     const data = await getdata()
//     data.push(sightingData)
// }