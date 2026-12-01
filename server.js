import express from "express";
import { Airbox } from "@airboxhq/api";

const client = new Airbox(process.env.WHATSAPP_API_KEY);
const app = express();

app.post("/send-text", async (req, res) => {
  const { data, error } = await client.messages.send({
    to: "+77011234567",
    channel: "whatsapp",
    type: "text",
    text: {
      body: "Hello! Your order #1042 is ready, and you can pick it up today until 8 pm.",
    },
  }, { idempotencyKey: "order-1042" });

  if (error) {
    throw new Error(`${error.code}: ${error.message} (${error.requestId})`);
  }

  res.json(data);
});

app.listen(3000);
