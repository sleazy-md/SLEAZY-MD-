const makeWASocket = require('@whiskeysockets/baileys').default
const { useMultiFileAuthState } = require('@whiskeysockets/baileys')
const pino = require('pino')
const fs = require('fs')
const path = require('path')
const config = require('./config')

async function start() {
  const { state, saveCreds } = await useMultiFileAuthState('auth')
  const sock = makeWASocket({ auth: state, logger: pino({level:'silent'}) })
  sock.ev.on('creds.update', saveCreds)
  sock.ev.on('connection.update', async (u) => {
    if(u.connection === 'open') console.log('SLEAZY-MD ONLINE')
  })

  const plugins = []
  const pluginFolder = path.join(__dirname, 'plugins')
  if(fs.existsSync(pluginFolder)){
    for(const file of fs.readdirSync(pluginFolder)){
      if(file.endsWith('.js')){
        plugins.push(require(path.join(pluginFolder, file)))
      }
    }
  }

  sock.ev.on('messages.upsert', async ({messages}) => {
    const m = messages[0]
    if(!m.message || m.key.fromMe) return
    const text = m.message.conversation || m.message.extendedTextMessage?.text || ''
    if(!text.startsWith(config.prefix)) return
    const args = text.slice(config.prefix.length).trim().split(/ +/)
    const cmd = args.shift().toLowerCase()
    m.chat = m.key.remoteJid
    for(const plugin of plugins){
      if(plugin.command && plugin.command.includes(cmd)){
        try{ await plugin.run(m, sock, config, args) }catch(e){ console.log(e) }
      }
    }
  })
}
start()
