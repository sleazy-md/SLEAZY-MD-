module.exports = {
  command: ['chreact'],
  run: async (m, sock, config) => {
    const chat = m.key.remoteJid
    const args = m.text.split(' ')
    const emoji = args[1] || '❤️'
    const quoted = m.message?.extendedTextMessage?.contextInfo?.quotedMessage
    const quotedKey = m.message?.extendedTextMessage?.contextInfo?.stanzaId
    if (!quoted) {
      await sock.sendMessage(chat, { text: 'Reply to a channel post with .chreact ❤️' })
      return
    }
    await sock.sendMessage(chat, {
      react: {
        text: emoji,
        key: {
          remoteJid: chat,
          id: quotedKey,
          fromMe: false,
          participant: m.message.extendedTextMessage.contextInfo.participant
        }
      }
    })
  }
}
