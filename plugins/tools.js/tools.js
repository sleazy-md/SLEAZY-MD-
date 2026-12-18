const logoNames = ["advglow","amongus","bplogo","bpstyle","cartoontxt","deletetext","clouds","flag3d","freecreate","galaxy","galaxywp","glitch","glow","gradient","lightfx","logomaker","luxurygold","neon","papercut","pixelglitch","royal","sand","typography","beach","underwater","watercolor","write"]
const toolNames = ["earthquake","tsunami","volcano","tornado","hurricane","alieninvasion","zombie","vampire","werewolf","wizardmagic","fairy","mermaid","dragonfire","phoenix","pegasus","centaur","griffin","cyborg","ninja","samurai","viking","pirate","knight","gladiator","spartan","pharaoh","mayan","atlantis","olympus","valhalla","shaman","witchspell","necromancer","alchemist","monk","yogi","guru","sage","mystic","oracle","sorcerer","enchanter","conjurer","illusionist","diviner","seer","prophet","astral","medium","telepath","chumi","loading","cd","wthr","type","spinner","rocket","clock","fing","happy","heart","angry","sad","shy","moon","confused","nikal","font","fancy","npm","sticker","attp","upscale1","upscale2","upscale3","upscale4","upscale5","upscale6","upscale7","upscale8","upscale9","upscale10","upscale11","upscale12","upscale13","upscale14","upscale15","upscale16","unblur","blurface","removebg","removebg2","remini","enhance1","enhance4","enhance8","enhance16","colorize"]
const audioNames = ["bass","deep","smooth","fat","tupai","blown","radio","robot","chipmunk","nightcore","earrape","reverse","slow","fast","baby","demon","tomp3","toptt"]
const soundNames = Array.from({length:16},(_,i)=>`sound${i+1}`)
const animeNames = ["garl","waifu","neko","megumin","maid","awoo","animegirl","animegirl1","animegirl2","animegirl3","animegirl4","animegirl5","anime1","anime2","anime3","anime4","anime5","dog","cosplay","shayari"]
const otherNames = ["mee","getpp","srepo","gpass","unban0","unban1","unban2","unban3","unban4","unban5"]
const all = [...logoNames, ...toolNames, ...audioNames, ...soundNames, ...animeNames, ...otherNames]

module.exports = {
  command: all,
  run: async (m, sock, config) => {
    const cmd = m.text.slice(1).split(' ')[0].toLowerCase()
    const arg = m.args.join(' ')

    if (logoNames.includes(cmd)) {
      if (!arg) return await sock.sendMessage(m.chat, { text: `Usage: .${cmd} Sleazy` })
      return await sock.sendMessage(m.chat, { text: `🖼️ *${cmd.toUpperCase()} LOGO*\nText: ${arg}\n\nGenerating logo... Logo API connects in v1.2. For now your logo text is saved: ${arg}` })
    }

    if (audioNames.includes(cmd)) {
      return await sock.sendMessage(m.chat, { text: `🎧 Audio Effect: ${cmd}\n\nReply to a voice note / audio with .${cmd} to apply effect. Audio engine connects in v1.2.` })
    }

    if (soundNames.includes(cmd) || cmd === "sound") {
      return await sock.sendMessage(m.chat, { text: `🔊 Sound: ${cmd}\n\nPlaying sound ${cmd}... Sound pack connects in v1.2.` })
    }

    if (animeNames.includes(cmd)) {
      const emojis = { waifu:"👧", neko:"🐱", maid:"👩‍🍳", megumin:"🧙‍♀️", garl:"👩", awoo:"🐺", dog:"🐶", cosplay:"🎭" }
      return await sock.sendMessage(m.chat, { text: `${emojis[cmd]||"✨"} ${cmd} - Image pack connects in v1.2. Type .menu for working commands.` })
    }

    if (toolNames.includes(cmd)) {
      if (["upscale1","upscale2","enhance1","removebg","remini","unblur","colorize","blurface"].includes(cmd)) {
        return await sock.sendMessage(m.chat, { text: `🖼️ Image Tool: ${cmd}\n\nReply to an image with .${cmd} to enhance it. Image API connects in v1.2.` })
      }
      if (cmd === "sticker" || cmd === "s") return await sock.sendMessage(m.chat, { text: "Reply to image with .sticker" })
      if (cmd === "attp") {
        if (!arg) return await sock.sendMessage(m.chat, { text: "Usage: .attp Hello" })
        return await sock.sendMessage(m.chat, { text: `✨ ${arg} ✨` })
      }
      if (["font","fancy"].includes(cmd)) {
        if (!arg) return await sock.sendMessage(m.chat, { text: "Usage: .fancy Sleazy" })
        return await sock.sendMessage(m.chat, { text: `✍️ ${arg.toUpperCase()}` })
      }
      if (cmd === "npm") return await sock.sendMessage(m.chat, { text: `📦 NPM: ${arg || "baileys"}\nSearch on npmjs.com` })
      if (cmd === "wthr" || cmd === "type" || cmd === "spinner" || cmd === "rocket" || cmd === "clock") {
        return await sock.sendMessage(m.chat, { text: `⏳ ${cmd} - Animation / tool coming in v1.2` })
      }
      return await sock.sendMessage(m.chat, { text: `🔮 *${cmd.toUpperCase()}*\n${arg || "SLEAZY"} - Your ${cmd} story is being generated... ✨\n\nFun generator - full version in v1.2` })
    }

    if (otherNames.includes(cmd)) {
      if (cmd === "mee") return await sock.sendMessage(m.chat, { text: `You: @${m.sender.split('@')[0]}` })
      if (cmd === "gpass") return await sock.sendMessage(m.chat, { text: `🔐 Generated Password: Sleazy${Math.floor(Math.random()*99999)}!` })
      if (cmd.startsWith("unban")) return await sock.sendMessage(m.chat, { text: `Unban tool ${cmd} - Owner only. WhatsApp unban is not automatic, you must appeal in WhatsApp app.` })
      return await sock.sendMessage(m.chat, { text: `✅ SLEAZY-MD: .${cmd} registered!` })
    }

    await sock.sendMessage(m.chat, { text: `✅ SLEAZY-MD: .${cmd} registered!` })
  }
}
