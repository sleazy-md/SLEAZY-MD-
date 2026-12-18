module.exports = {
  command: ["tagall", "everyone"],
  run: async (m, sock) => {
    if (!m.chat.endsWith('@g.us')) return await sock.sendMessage(m.chat, { text: "Only in groups!" })
    const meta = await sock.groupMetadata(m.chat)
    const members = meta.participants.map(p => p.id)
    let text = `📢 *TAG ALL - SLEAZY-MD*\n\n`
    members.forEach((id, i) => text += `${i+1}. @${id.split('@')[0]}\n`)
    await sock.sendMessage(m.chat, { text, mentions: members })
  }
}
