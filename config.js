require("dotenv").config();

module.exports = {
    apiId: process.env.TG_API_ID || "account_api_id",
    apiHash: process.env.TG_API_HASH || "account_api_hash",
    sessionStr: process.env.TG_STRING_SESSION || "",
    sourceChannel: process.env.SOURCE_CHANNEL || "https://t.me/source_channel_username",
    destination: process.env.DESTINATION_CHANNEL || "https://t.me/destination_channel_username",
    messageLimited: process.env.TG_MESSAGE_LIMITED || 100
}