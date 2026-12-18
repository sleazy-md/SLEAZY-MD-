module.exports = {
  command: ["promote"],
  run: async (m, sock) => {
    const target = m.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0]
    if (!target) return await sock.sendMessage(m.chat, { text: "Tag someone: .promote @user" })
    await sock.groupParticipantsUpdate(m.chat, [target], 'promote')
    await sock.sendMessage(m.chat, { text: `Promoted @${target.split('@')[0]} to admin 👑`, mentions: [target] })
  }
}
