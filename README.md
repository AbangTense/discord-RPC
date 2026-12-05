Langkah Mudah Membuat Discord RPC (Desktop)
===========================================

Bahan
1. Discord Desktop
2. Node.js (diperlukan untuk menjalankan perintah npm dan node)
3. Berkas rpc.js, start-rpc.bat, dan start-rpc.vbs hasil ekstrak
=====================================================================

A. Menyiapkan Application ID
Buka Discord Desktop.
Kunjungi https://discord.com/developers/applications.
Klik New Application atau pilih aplikasi yang sudah ada.
Pada bagian General Information, cari Application ID, lalu klik Copy.
=========================================================================

B. Memasang dan Menjalankan RPC
Buat folder discord-rpc di lokasi yang tidak memerlukan izin administrator, misalnya D:\discord-rpc.
Buka folder tersebut, ketik cmd pada bilah alamat, lalu tekan Enter.
Di Command Prompt, jalankan perintah berikut dan tunggu hingga selesai:
"npm install @xhayper/discord-rpc"

Di dalam folder akan muncul package.json, package-lock.json, dan node_modules.

Salin rpc.js ke folder discord-rpc, sejajar dengan package.json.
Buka rpc.js dengan Notepad, ganti APPLICATION_ID_KAMU dengan Application ID Anda, lalu simpan.
Di Command Prompt, jalankan perintah berikut:
"node rpc.js"
Jika muncul tulisan ✅ RPC aktif, periksa profil Discord Anda. Jika RPC tampil, berarti Anda berhasil.
Tekan Ctrl + C untuk menghentikan RPC, lalu tutup Command Prompt.
=========================================================================

C. Mengaktifkan RPC Secara Otomatis
Jika folder Anda bukan D:\discord-rpc, sesuaikan lokasi folder di dalam kedua berkas tersebut.
Klik kanan start-rpc.vbs, lalu pilih Send to → Desktop (create shortcut). Pada Windows 11, pilih Show more options terlebih dahulu jika menu Send to tidak terlihat.
Tekan Win + R, ketik "shell:startup", lalu tekan Enter.
Pindahkan pintasan dari desktop ke folder Startup yang terbuka.
Mulai ulang (restart) PC, lalu periksa apakah RPC muncul di profil Discord Anda.
=========================================================================

D. untuk mematikan discord RPC yang sedang berjalan
"ctrl+shift+esc" terus cari node js runtime dan end taks
=========================================================================

E. untuk mengeditnya ada di file "rpc.js"
=========================================================================

Catatan
Agar Discord terbuka otomatis, buka User Settings → Windows Settings, lalu aktifkan Open Discord.
Agar RPC terlihat di profil, buka User Settings → Activity Privacy, lalu aktifkan Share my activity.
Jeda 15 detik pada skrip memberikan waktu bagi Discord untuk terbuka terlebih dahulu.
Cukup letakkan pintasan start-rpc.vbs di folder Startup. Pintasan start-rpc.bat tidak perlu dimasukkan agar RPC tidak berjalan dua kali.

Sekian dan terima gaji
