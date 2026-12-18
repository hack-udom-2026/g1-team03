import express from "express";
import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import { env } from "cloudflare:workers";

const app = express();
app.use(express.json());

const items = [
  { id: 1, title: "การบ้านวิชาประวัติศาสตร์", done: false, icon: "📜" },
  { id: 2, title: "การบ้านวิชาภาษาอังกฤษ", done: false, icon: "🔤" },
  { id: 3, title: "การบ้านวิชาสังคมศึกษา", done: false, icon: "🌏" },
];

app.get("/api/items", (req, res) => {
  res.json(items);
});

app.post("/api/items", (req, res) => {
  const title = req.body.title;
  if (!title || !title.trim()) {
    return res.status(400).json({ error: "title is required" });
  }
  const item = { id: Date.now(), title: title.trim(), done: false, icon: "📝" };
  items.push(item);
  res.status(201).json(item);
});

app.put("/api/items/:id", (req, res) => {
  const item = items.find((i) => i.id === Number(req.params.id));
  if (!item) {
    return res.status(404).json({ error: "not found" });
  }
  if (req.body.title !== undefined) item.title = req.body.title;
  if (req.body.done !== undefined) item.done = req.body.done;
  res.json(item);
});

app.delete("/api/items/:id", (req, res) => {
  const index = items.findIndex((i) => i.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: "not found" });
  }
  items.splice(index, 1);
  res.status(204).end();
});

createServer(app).listen(8080);
export default httpServerHandler({ port: 8080 });
