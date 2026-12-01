# Airbox Express example

Send a WhatsApp message with [Airbox](https://github.com/airboxhq) from an Express route: one call to the Airbox API, which sends WhatsApp and Instagram messages through one REST API.

## Run it

1. Get a test key: sign up at https://crm.fintelligence.kz/register/integrator. A test key sends to a simulator, so nothing reaches a real phone.
2. Put it in the environment:

   ```bash
   export WHATSAPP_API_KEY=your-test-key
   ```

3. Install and start the server:

   ```bash
   npm install
   npm start
   ```

Then send a message:

```bash
curl -X POST http://localhost:3000/send-text
```

## License

MIT
