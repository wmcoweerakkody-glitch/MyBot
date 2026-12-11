const { Client, LocalAuth, MessageMedia } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const express = require('express');
const axios = require('axios');
const app = express();

app.get('/', (req,res) => { res.send('Bot Online bn!'); });
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server ON'));

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: { 
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'] 
    }
});

client.on('qr', (qr) => { 
    console.log('QR එක Scan කරපන් bn');
    qrcode.generate(qr, {small: true}); 
});
client.on('ready', () => { console.log('Bot 24/7 Ready!'); });

client.on('message', async msg => {
    const body = msg.body;
    if (body === '.menu') {
        msg.reply(`🤖 *MAGE BOT MENU* 🤖\n\n📥 .dl [link] - Link එකකින් Download\n👋 .hi - Hello`);
    }
    if (body === '.hi') msg.reply('Hello bn! Mama online 😎');
    if (body.startsWith('.dl ')) {
        const link = body.split(' ')[1];
        if(!link) return msg.reply('Link එකක් දාපන් bn.');
        msg.reply('Download කරනවා bn, ටිකක් ඉන්න... ⏳');
        try {
            const response = await axios.get(link, { responseType: 'arraybuffer' });
            const media = new MessageMedia('image/jpeg', Buffer.from(response.data).toString('base64'));
            msg.reply(media, undefined, { caption: 'Meka aran bn! ✅' });
        } catch(e) {
            msg.reply('Download වුනේ නෑ bn, Link එක වැරදියි.');
        }
    }
});
client.initialize();
