const map = { a:"ᴀ", b:"ʙ", c:"ᴄ", d:"ᴅ", e:"ᴇ", f:"ғ", g:"ɢ", h:"ʜ", i:"ɪ", j:"ᴊ", k:"ᴋ", l:"ʟ", m:"ᴍ", n:"ɴ", o:"ᴏ", p:"ᴘ", q:"ǫ", r:"ʀ", s:"s", t:"ᴛ", u:"ᴜ", v:"ᴠ", w:"ᴡ", x:"x", y:"ʏ", z:"ᴢ" }
module.exports = {
  command: ["fancy", "font"],
  run: async (m, sock) => {
    const text = m.args.join(' ').toLowerCase()
    if (!text) return await sock.sendMessage(m.chat, { text: "Usage: .fancy sleazy" })
    const out = text.split('').map(c => map[c] || c).join('')
    await sock.sendMessage(m.chat, { text: out })
  }
}
