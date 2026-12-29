import { handleGet, handlePost, handleNews } from "../handlers/routehandlers.js";

export default async function handler(req, res) {
  console.log("Incoming request:", req.method, req.url);
  const pathname = req.url.split("?")[0];

  if (pathname === "/api/news") {
    return await handleNews(req, res);
  }

  if (pathname === "/api" || pathname === "/api/") {
    if (req.method === "GET") return await handleGet(res);
    if (req.method === "POST") return await handlePost(req, res);
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not found", receivedUrl: req.url }));
}
