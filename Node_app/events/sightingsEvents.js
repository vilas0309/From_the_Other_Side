import {EventEmitter} from "node:events"
import {createAlert} from "../utils/createAlerts.js"

export const sightingsEvents = new EventEmitter()

sightingsEvents.on('sighting-added',createAlert)