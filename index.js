const { TelegramClient } = require("telegram");
const { StringSession } = require("telegram/sessions");
const config = require("./config");
const input = require("input");

const apiId = Number(config.apiId);
const apiHash = config.apiHash;
const stringSession = new StringSession(config.sessionStr);

(async () => {
    const client = new TelegramClient(stringSession, apiId, apiHash, {
        connectionRetries: 5,
    });

    // Login sequence
    await client.start({
        phoneNumber: async () => await input.text("Phone number: "),
        password: async () => await input.text("2FA password (if any): "),
        phoneCode: async () => await input.text("Code: "),
        onError: (err) => console.error("Login error:", err),
    });

    client.setParseMode("html"); // Set default parse mode

    console.log("Login successful");
    console.log("Session string:", client.session.save());

    // Get entities 
    const source = await client.getEntity(config.sourceChannel);
    const dest = await client.getEntity(config.destination);

    // Get all messages
    const messages = await client.getMessages(source, {
        limit: config.messageLimited
    });

    let count = 0;

    for (let msg of messages) {
        // Filter just messages have video
        if (msg.video || (msg.media && msg.media.className === "MessageMediaDocument" && msg.video)) {
            console.log("🎥 The video is forwarding...");

            await client.forwardMessages(dest, {
                messages: [msg.id],
                fromPeer: source
            }).then(() => count++);
        }
    }

    console.log(`🚀 Fetched ${config.messageLimited} message${config.messageLimited === 1 ? "" : "s"} and forward ${count} vide${count === 1 ? "" : "s"}.`);
})();
