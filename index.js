const {
    TelegramClient,
    Api
} = require("telegram");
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
    async function resolveChannel(link) {
        if (link.includes("joinchat") || link.includes("+")) {
            const hash = link.split("/").pop().replace("+", "");
            try {
                const result = await client.invoke(
                    new Api.messages.ImportChatInvite({ hash })
                );

                return Number(result.chat.id);
            }

            catch {
                const result = await client.invoke(
                    new Api.messages.CheckChatInvite({ hash })
                );

                return await client.getEntity(Number(result.chat.id));
            }
        }

        else {
            const username = link.replace("https://t.me/", "").replace("@", "");
            return await client.getEntity(username);
        }
    }

    const source = await resolveChannel(config.sourceChannel);
    const dest = await resolveChannel(config.destination);

    // Get all messages
    const messages = await client.getMessages(source, {
        limit: config.messageLimited
    });

    let count = 0;

    for (let msg of messages.reverse()) {
        // Filter just messages have video
        if (msg.video || (msg.media && msg.media.className === "MessageMediaDocument" && msg.video)) {
            console.log(`[${count + 1}] | 🎥 The video is forwarding...`);

            await client.forwardMessages(dest, {
                messages: [msg.id],
                fromPeer: source,
                dropAuthor: true
            }).then(() => count++);
        }
    }

    console.log(`🚀 Fetched ${config.messageLimited} message${config.messageLimited === 1 ? "" : "s"} and forward ${count} vide${count === 1 ? "" : "s"}.`);
})();
