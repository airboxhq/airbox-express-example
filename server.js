import express from "express";
import { Airbox } from "@airboxhq/api";
import { Webhook } from "standardwebhooks";

const client = new Airbox(process.env.AIRBOX_API_KEY);
const app = express();

app.post("/send-text", async (req, res) => {
  const { data, error } = await client.messages.sendText({
    to: "+77011234567",
    body: "Hello! Your order #1042 is ready, and you can pick it up today until 8 pm.",
    channel: "whatsapp",
  }, { idempotencyKey: "order-1042" });

  if (error) {
    throw new Error(`${error.code}: ${error.message} (${error.requestId})`);
  }

  res.json(data);
});

app.post("/webhooks", express.raw({ type: "application/json" }), (req, res) => {
  const webhook = new Webhook(process.env.WEBHOOK_SECRET);
  let event;

  try {
    event = webhook.verify(req.body, req.headers);
  } catch {
    return res.sendStatus(400);
  }

  if (event.type === "message.received") {
    console.log(event.data.from, event.data.text?.body);
  }

  res.sendStatus(200);
});

app.listen(3000);
