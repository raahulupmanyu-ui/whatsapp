const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const express = require('express');
const app = express();
const port = process.env.PORT  3000;

const client = new Client({
    authStrategy new LocalAuth(),
    puppeteer {
        args ['--no-sandbox', '--disable-setuid-sandbox'],  Hostinger ke liye zaroori hai
    }
});

 Logs mein QR Code dikhane ke liye
client.on('qr', (qr) = {
    console.log('QR RECEIVED', qr);
    qrcode.generate(qr, {small true});
});

client.on('ready', () = {
    console.log('WhatsApp CRM is Ready!');
});

 Simple CRM Logic Auto Reply
client.on('message', async msg = {
    if (msg.body.toLowerCase() === 'hello') {
        msg.reply('Welcome to Rasta Aur Rider CRM! Hum aapko jald call karenge.');
    }
});

client.initialize();

app.get('', (req, res) = {
    res.send('h1WhatsApp CRM Server is Running...h1pCheck Runtime Logs for QR Code.p');
});

app.listen(port, () = {
    console.log(`Server running on port ${port}`);
});