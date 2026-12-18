module.exports = {
  command: ["menu", "help"],
  run: async (m, sock, config) => {
    const menu = `╭───〔 SLEAZY-MD 〕───⊷
├ Owner: ${config.ownerName}
├ Prefix: ${config.prefix}
├ Version: 1.0.0
╰──────────────────⊷

『 MAIN 』
┋ ${config.prefix}menu
┋ ${config.prefix}ping
┋ ${config.prefix}alive
┋ ${config.prefix}owner

『 DOWNLOAD 』
┋ ${config.prefix}play

『 FUN 』
┋ ${config.prefix}joke
┋ ${config.prefix}quote
┋ ${config.prefix}ship
┋ ${config.prefix}roast

> © Powered by SLEAZY-MD`
    await sock.sendMessage(m.chat, { text: menu })

 }
}
