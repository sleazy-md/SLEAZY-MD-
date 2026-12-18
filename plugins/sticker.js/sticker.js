module.exports = {
  command: ["sticker", "s"],
  run: async (m, sock) => {
    const quoted = m.message?.extendedTextMessage?.contextInfo?.quotedMessage
    if (!quoted?.imageMessage) return await sock.sendMessage(m.chat, { text: "Reply to an image with .sticker" })
    await sock.sendMessage(m.chat, { text: "Sticker maker coming in v1.1 - for now use .attp" })
  }
}
