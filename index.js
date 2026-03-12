const express = require("express");
const Retell = require("retell-sdk").default;
const twilio = require("twilio");

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const client = new Retell({
  apiKey: "key_ce39679956361f8f5e321d86568f",
});

app.post("/voice-webhook", async (req, res) => {
  try {
    const phoneCallResponse = await client.call.registerPhoneCall({
      agent_id: "agent_7d34f519e6ac00b290e3353548",
      from_number: req.body.From || "+420910921738",
      to_number: req.body.To || "+420910921738",
      direction: "inbound",
    });

    const VoiceResponse = twilio.twiml.VoiceResponse;
    const voiceResponse = new VoiceResponse();
    const dial = voiceResponse.dial();
    dial.sip(`sip:${phoneCallResponse.call_id}@sip.retellai.com`);

    res.set("Content-Type", "text/xml");
    res.send(voiceResponse.toString());
  } catch (error) {
    console.error("Error:", error);
    res.status(500).send("Error");
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
