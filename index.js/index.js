const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const client = new Client({ authStrategy: new LocalAuth(), puppeteer: { args: ['--no-sandbox'] } });
client.on('qr', qr => { qrcode.generate(qr, {small: true}); });
client.on('ready', () => console.log('TWEX BOT Online'));
client.on('message', async msg => {
  const chat = await msg.getChat();
  if (!chat.isGroup) return;
  const text = msg.body.toLowerCase();
  if (text.includes('http') || text.includes('www.') || text.includes('.com')) {
    await msg.delete(true);
    await chat.removeParticipants([msg.author]);
  }
  const badWords = ['كسم','قحبة','منيوك'];
  if (badWords.some(w => text.includes(w))) {
    await msg.delete(true);
    await chat.removeParticipants([msg.author]);
  }
});
client.initialize();
