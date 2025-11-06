import express from "express";
import { ChatOllama } from "@langchain/ollama";

const app = express();

const chat = new ChatOllama({
  model: "llama3.2",
});

app.get("/", async (req, res) => {
  const response = await chat.invoke("Hello, how are you?");
  res.send(response.content);
});

app.listen(8000, () => {
  console.log("Server is running on http://localhost:8000");
});
