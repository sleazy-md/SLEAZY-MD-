module.exports = {
  command: ["attp"],
  run: async (m, sock) => {
    const text = m.args.join(' ')
    if (!text) return await sock.sendMessage(m.chat, { text: "Usage: .attp Hello" })
    await sock.sendMessage(m.chat, { text: `✨ ${text} ✨\n(Attp sticker will be added with API in next update)` })
  }
}
