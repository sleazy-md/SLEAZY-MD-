module.exports = {
  command: ['demote'],
  run: async (m, sock, config) => {
    const chat = m.key.remoteJid
    const target = m.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0] || m.message?.extendedTextMessage?.contextInfo?.participant
    if (!target) {
      await sock.sendMessage(chat, { text: 'Tag the person to demote. Example: .demote @user' })
      return
    }
    await sock.groupParticipantsUpdate(chat, [target], 'demote')
    await sock.sendMessage(chat, { text: `Demoted @${target.split('@')[0]} to member`, mentions: [target] })
  }
}
