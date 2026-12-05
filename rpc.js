const { Client } = require('@xhayper/discord-rpc');

const rpc = new Client({ clientId: 'APPLICATION_ID_KAMU' });

rpc.on('ready', () => {
  rpc.user?.setActivity({
    details: 'siapa kamu',        // baris 1
    state: 'saya adalah...',          // baris 2
    startTimestamp: Date.now(),              // timer "elapsed"
    largeImageKey: 'emoji',                   // key dari Art Assets
    largeImageText: 'logo',  // teks saat gambar di-hover
    buttons: [
      { label: 'link1', url: 'https://discord.gg/xxxxx' },
      { label: 'link2', url: 'https://discord.gg/xxxx' },
    ],
  });
  console.log('✅ RPC aktif');
});

rpc.login();