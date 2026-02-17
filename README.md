ّ# Telegram Video Forwarder (Userbot)

A professional **Telegram Userbot automation tool** built with **Node.js** and **GramJS (MTProto)** that forwards **only video messages** from a source channel to a destination channel.

This project logs in using a Telegram user account (not a Bot API token) and filters messages to forward **video-only content** efficiently and safely.

---

## 🚀 Features

- 🔐 Login using Telegram User Account (MTProto)
- 🎥 Filters and forwards **only video messages**
- 🔁 Supports public and private channels (invite links included)
- 🧠 Smart channel resolution (username or invite hash)
- 🧾 HTML parse mode enabled by default
- 👤 Option to drop original author (clean forward)
- ⚡ Lightweight and fast execution
- 🔑 String session support (no repeated login required)

---

## 🛠 Tech Stack

- Node.js
- [GramJS](https://github.com/gram-js/gramjs)
- Telegram MTProto API
- dotenv

---

## 📦 Installation

Clone the repository:

```bash
git clone https://github.com/Sobhan-SRZA/forward-telegram-videos-to-id.git
cd forward-telegram-videos-to-id
````

Install dependencies:

```bash
npm install
```

---

## 🔑 Getting Telegram API Credentials

1. Go to: [https://my.telegram.org](https://my.telegram.org)
2. Login with your Telegram account
3. Open **API development tools**
4. Create a new application
5. Copy your:

   * `api_id`
   * `api_hash`

---

## ⚙️ Configuration

Create a `.env` file in the root directory:

```env
TG_API_ID=your_api_id
TG_API_HASH=your_api_hash
TG_STRING_SESSION=
SOURCE_CHANNEL=https://t.me/source_channel_username
DESTINATION_CHANNEL=https://t.me/destination_channel_username
TG_MESSAGE_LIMITED=100
```

### Environment Variables

| Variable              | Description                                       |
| --------------------- | ------------------------------------------------- |
| `TG_API_ID`           | Telegram API ID                                   |
| `TG_API_HASH`         | Telegram API Hash                                 |
| `TG_STRING_SESSION`   | Saved session string (optional after first login) |
| `SOURCE_CHANNEL`      | Source channel link (public or invite)            |
| `DESTINATION_CHANNEL` | Destination channel link                          |
| `TG_MESSAGE_LIMITED`  | Number of messages to scan                        |

---

## ▶️ Running the Project

Start the application:

```bash
node index.js
```

On first run you will be prompted for:

* Phone number
* Login code
* 2FA password (if enabled)

After successful login, the terminal will print:

```
Session string: XXXXX
```

Copy that session string into your `.env` file as `TG_STRING_SESSION` to avoid logging in again.

---

## 🧠 How It Works

1. Logs in using MTProto (user account)
2. Resolves source and destination channels
3. Fetches the latest messages (based on limit)
4. Filters messages that contain video media
5. Forwards only video messages
6. Drops original author metadata (clean forward)

---

## 📂 Project Structure

```
├── index.js        # Main execution file
├── config.js       # Environment configuration
├── .env            # Environment variables (not committed)
├── package.json
└── README.md
```

---

## 🔎 Channel Support

This project supports:

* Public channels
  `https://t.me/channel_username`

* Private invite links
  `https://t.me/+invite_hash`
  `https://t.me/joinchat/invite_hash`

The script automatically detects and resolves both types.

---

## ⚠️ Important Notes

* Your Telegram account must be a member of the source channel.
* Forwarding large numbers of messages may trigger Telegram rate limits.
* This tool uses a **real user account**, not a bot.
* Use responsibly and comply with Telegram’s Terms of Service.

---

## 🧩 Future Improvements (Optional Ideas)

* Real-time forwarding using event listeners
* Database support for tracking last forwarded message
* File size filtering (e.g., forward videos > 10MB only)
* Caption editing before forwarding
* Delay system to avoid flood limits
* Multi-channel forwarding

---

## 📄 License

MIT License

---

## 🤝 Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

---

## ⭐ Support

If you find this project useful, consider giving it a star.
