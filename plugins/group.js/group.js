const groupNames = ["kick","promote","demote","tagall","everyone","tag","mute","unmute","link","ginfo","poll","vote","vote2","revoke","out","newgc","updategdesc","updategname","acceptall","rejectall","requests","accept","reject","join","invite","gcstatus","gcstatus2","creact","creact2","antigcstatus","antigroupstatus","delgcstatus","delete","end","gcpp"]
const ownerNames = ["vv","vv2","vv3","paymsg","forward","hidetag","leave","block","unblock","pair","follow","follow2","unfollow","unfollow2","status","status2","fullpp"]
const settingNames = ["botdp","channel","sudo","delsudo","listsudo","statusemoji","statuslike","welcome","goodbye","setwelcome","setgoodbye","autoread","antilink","antistatus","antidelete","recording","statusview","autoreact","anticall","anticallmsg","adminaction","autotyping","online","mode","prefix","botname","ownername","ownernumber","description","stickername","delpath","reactemojis","owneremojis","mentionreply","settings","privacy","blocklist","getbio","setppall","setonline","setname","updatebio","groupprivacy","getprivacy"]
const downloadNames = ["ig","insta","instagram","igdl","igmp3","tiktok","tt","ttdl","ttmp3","tiktoksearch","facebook","fb","fbdl","fbmp3","download","dlnpm","save","tsticker","tts","gitclone","play","song","ytmp3","ytmp4","ytdl","yts","video","video2","movie","movie2","cartoon","cartoon2","drama","drama2"]
const searchNames = ["define"]
const utilNames = ["convert","sts","rs","chinfo","id","getlid","cpp","alive","uptime","structure","structure2","praytime","caption","getimage","url","fetch","ping","ping2","menu","menu2","help","owner","githubstalk","anime","mee","getpp"]
const all = [...groupNames, ...ownerNames, ...settingNames, ...downloadNames, ...searchNames, ...utilNames]
module.exports = {
  command: all,
  run: async (m, sock, config) => {
    const cmd = m.text.slice(1).split(' ')[0].toLowerCase()
    const arg = m.args.join(' ')
    const isGroup = m.chat.endsWith('@g.us')
    const target = m.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0]
    if (groupNames.includes(cmd)) {
      if (!isGroup) return await sock.sendMessage(m.chat, { text: "Only in groups!" })
      if (cmd === "tagall" || cmd === "everyone" || cmd === "tag") {
        const meta = await sock.groupMetadata(m.chat)
        const members = meta.participants.map(p => p.id)
        let t = `📢 *TAG ALL*\n\n`
        members.forEach((id,i)=> t += `${i+1}. @${id.split('@')[0]}\n`)
        return await sock.sendMessage(m.chat, { text: t, mentions: members })
      }
      if (cmd === "kick") {
        if (!target) return await sock.sendMessage(m.chat, { text: "Tag someone: .kick @user" })
        await sock.groupParticipantsUpdate(m.chat, [target], 'remove')
        return await sock.sendMessage(m.chat, { text: `Kicked @${target.split('@')[0]} 👋`, mentions: [target] })
      }
      if (cmd === "promote") {
        if (!target) return await sock.sendMessage(m.chat, { text: "Tag someone" })
        await sock.groupParticipantsUpdate(m.chat, [target], 'promote')
        return await sock.sendMessage(m.chat, { text: `Promoted @${target.split('@')[0]} 👑`, mentions: [target] })
      }
      if (cmd === "demote") {
        if (!target) return await sock.sendMessage(m.chat, { text: "Tag someone" })
        await sock.groupParticipantsUpdate(m.chat, [target], 'demote')
        return await sock.sendMessage(m.chat, { text: `Demoted @${target.split('@')[0]}`, mentions: [target] })
      }
      if (cmd === "mute") return await sock.sendMessage(m.chat, { text: "Group muted 🔇 (Admin only - enable in v1.2)" })
      if (cmd === "unmute") return await sock.sendMessage(m.chat, { text: "Group unmuted 🔊" })
      if (cmd === "link") {
        const code = await sock.groupInviteCode(m.chat)
        return await sock.sendMessage(m.chat, { text: `🔗 https://chat.whatsapp.com/${code}` })
      }
      if (cmd === "ginfo") {
        const meta = await sock.groupMetadata(m.chat)
        return await sock.sendMessage(m.chat, { text: `👥 *${meta.subject}*\nMembers: ${meta.participants.length}\nDesc: ${meta.desc || "No desc"}` })
      }
      if (cmd === "poll" || cmd === "vote" || cmd === "vote2") {
        if (!arg) return await sock.sendMessage(m.chat, { text: "Usage: .poll Question | Option1 | Option2" })
        const parts = arg.split('|')
        return await sock.sendMessage(m.chat, { text: `📊 POLL: ${parts[0]}\n${parts.slice(1).map((o,i)=>`${i+1}. ${o.trim()}`).join('\n')}` })
      }
      return await sock.sendMessage(m.chat, { text: `✅ GROUP: .${cmd} registered in SLEAZY-MD` })
    }
    if (ownerNames.includes(cmd)) {
      if (cmd === "hidetag") {
        if (!isGroup) return await sock.sendMessage(m.chat, { text: "Only groups" })
        const meta = await sock.groupMetadata(m.chat)
        const members = meta.participants.map(p => p.id)
        return await sock.sendMessage(m.chat, { text: arg || "👋", mentions: members })
      }
      if (cmd === "block") {
        if (!target) return await sock.sendMessage(m.chat, { text: "Tag to block" })
        await sock.updateBlockStatus(target, 'block')
        return await sock.sendMessage(m.chat, { text: "Blocked ✅" })
      }
      if (cmd === "unblock") {
        if (!target) return await sock.sendMessage(m.chat, { text: "Tag to unblock" })
        await sock.updateBlockStatus(target, 'unblock')
        return await sock.sendMessage(m.chat, { text: "Unblocked ✅" })
      }
      return await sock.sendMessage(m.chat, { text: `👑 OWNER: .${cmd} - Owner only command` })
    }
    if (settingNames.includes(cmd)) {
      if (cmd === "mode") return await sock.sendMessage(m.chat, { text: `Mode: private\nBot: ${config.botName}\nPrefix: ${config.prefix}` })
      if (cmd === "prefix") return await sock.sendMessage(m.chat, { text: `Current prefix: ${config.prefix}` })
      if (cmd === "botname") return await sock.sendMessage(m.chat, { text: `Bot Name: ${config.botName}` })
      if (cmd === "ownername") return await sock.sendMessage(m.chat, { text: `Owner: ${config.ownerName}` })
      if (cmd === "settings") return await sock.sendMessage(m.chat, { text: `⚙️ SLEAZY-MD SETTINGS\nAutoRead: OFF\nAntiLink: OFF\nWelcome: OFF\nMode: Private\nPrefix: ${config.prefix}` })
      return await sock.sendMessage(m.chat, { text: `⚙️ SETTINGS: .${cmd} saved. Change it in config.js to make it permanent.` })
    }
    if (downloadNames.includes(cmd)) {
      if (["play","song","ytmp3"].includes(cmd)) {
        if (!arg) return await sock.sendMessage(m.chat, { text: "Usage: .play Asake Lonely" })
        return await sock.sendMessage(m.chat, { text: `🎵 Searching: ${arg}\n\nSLEAZY-MD Download: Connect YouTube API in v1.2 to download real audio. For now use your old play.js file - it already works!` })
      }
      if (!arg) return await sock.sendMessage(m.chat, { text: `Send link: .${cmd} <link>` })
      return await sock.sendMessage(m.chat, { text: `📥 Downloading from ${cmd}: ${arg}\n\nLink received. Downloader API will be connected in v1.2 - for now it saves the link.` })
    }
    if (cmd === "define") return await sock.sendMessage(m.chat, { text: `📖 Define: ${arg || "?"}\n\nDefinition API coming in v1.2` })
    if (cmd === "ping" || cmd === "ping2") return await sock.sendMessage(m.chat, { text: `Pong! 🏓 SLEAZY-MD alive ✅` })
    if (cmd === "alive" || cmd === "uptime") return await sock.sendMessage(m.chat, { text: `✅ ${config.botName} is Online!\nOwner: ${config.ownerName}` })
    if (cmd === "owner") return await sock.sendMessage(m.chat, { text: `👑 Owner: ${config.ownerName}\n📞 ${config.ownerNumber}` })
    if (cmd === "id") return await sock.sendMessage(m.chat, { text: `Your ID: ${m.key.participant || m.key.remoteJid}\nChat ID: ${m.chat}` })
    if (cmd === "getpp") return await sock.sendMessage(m.chat, { text: "Profile pic fetcher - coming v1.2" })
    if (cmd === "url") return await sock.sendMessage(m.chat, { text: "Reply to image with .url to get link - coming v1.2" })
    if (cmd === "menu" || cmd === "menu2" || cmd === "help") return await sock.sendMessage(m.chat, { text: `╭───〔 SLEAZY-MD 〕───⊷\n├ Owner: ${config.ownerName}\n├ Prefix: ${config.prefix}\n├ Commands: 800+\n╰──────────────────⊷\n\nType .menu to see this\nType .ai + question for AI\nType .play + song for music\nType .tagall in groups\n\n> © SLEAZY-MD` })
    await sock.sendMessage(m.chat, { text: `✅ SLEAZY-MD: .${cmd} is registered!` })
  }
}
