const { default: makeWASocket, useMultiFileAuthState, DisconnectReason } = require("@whiskeysockets/baileys")
const pino = require("pino")
const fs = require("fs")
const path = require("path")
const config = require("./config")

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState("session")
  const sock = makeWASocket({
    logger: pino({ level: "silent" }),
    auth: state,
    printQRInTerminal: true
  })

  sock.ev.on("creds.update", saveCreds)

  sock.ev.on("connection.update", (update) => {
    const { connection, lastDisconnect } = update
    if (connection === "close") {
      const shouldReconnect = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut
      if (shouldReconnect) startBot()
    } else if (connection === "open") {
      console.log("SLEAZY-MD Connected")
    }
  })

  const commands = new Map()
  const pluginFolder = path.join(__dirname, "plugins")
  if (fs.existsSync(pluginFolder)) {
    for (const file of fs.readdirSync(pluginFolder)) {
      if (!file.endsWith(".js")) continue
      const cmd = require(path.join(pluginFolder, file))
      if (cmd.command) {
        for (const name of cmd.command) {
          commands.set(name, cmd)
        }
      }
    }
  }

  sock.ev.on("messages.upsert", async ({ messages }) => {
    const m = messages[0]
    if (!m.message || m.key.fromMe) return
    const text = m.message.conversation || m.message.extendedTextMessage?.text || ""
    if (!text.startsWith(config.prefix)) return

    const args = text.slice(1).trim().split(" ")
    const cmdName = args.shift().toLowerCase()
    const cmd = commands.get(cmdName)
    if (!cmd) return

    const msgObj = {
      chat: m.key.remoteJid,
      args: args,
      text: text,
      sender: m.key.participant || m.key.remoteJid
    }

    try {
      await cmd.run(msgObj, sock, config)
    } catch (e) {
      console.log(e)
    }
  })
}

startBot()
